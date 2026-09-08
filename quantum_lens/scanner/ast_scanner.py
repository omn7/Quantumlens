"""
AST Static Scanner with Semgrep integration and robust Regex/AST fallback parser.
"""
import os
import re
import subprocess
import json
from pathlib import Path
from typing import List, Dict, Any, Optional, Callable


class ASTScanFinding:
    """Dataclass representing a discovered cryptographic finding."""

    def __init__(
        self,
        file_path: str,
        line_number: int,
        code_snippet: str,
        algorithm: str,
        primitive_class: str,  # pke, kem, signature, block-cipher, hash
        key_length: Optional[int] = None,
        cipher_mode: Optional[str] = None,
        is_variable: bool = False,
        variable_name: Optional[str] = None,
        language: str = "unknown",
        raw_match: str = "",
    ):
        self.file_path = file_path
        self.line_number = line_number
        self.code_snippet = code_snippet.strip()
        self.algorithm = algorithm
        self.primitive_class = primitive_class
        self.key_length = key_length
        self.cipher_mode = cipher_mode
        self.is_variable = is_variable
        self.variable_name = variable_name
        self.language = language
        self.raw_match = raw_match

    def to_dict(self) -> Dict[str, Any]:
        return {
            "file_path": self.file_path,
            "line_number": self.line_number,
            "code_snippet": self.code_snippet,
            "algorithm": self.algorithm,
            "primitive_class": self.primitive_class,
            "key_length": self.key_length,
            "cipher_mode": self.cipher_mode,
            "is_variable": self.is_variable,
            "variable_name": self.variable_name,
            "language": self.language,
            "raw_match": self.raw_match,
        }


class ASTScanner:
    """Orchestrates static analysis scanning across project directories."""

    FALLBACK_PATTERNS = [
        # Java JCA
        {
            "name": "Java Cipher String",
            "language": "java",
            "regex": re.compile(
                r'Cipher\.getInstance\s*\(\s*["\']([^"\']+)["\']\s*\)', re.IGNORECASE
            ),
            "handler": lambda m: (m.group(1), "pke", False, None),
        },
        {
            "name": "Java Cipher Variable",
            "language": "java",
            "regex": re.compile(
                r"Cipher\.getInstance\s*\(\s*([a-zA-Z0-9_\.]+)\s*\)",
                re.IGNORECASE,
            ),
            "handler": lambda m: ("UNKNOWN_VARIABLE", "pke", True, m.group(1)),
        },
        {
            "name": "Java KeyPairGenerator String",
            "language": "java",
            "regex": re.compile(
                r'KeyPairGenerator\.getInstance\s*\(\s*["\']([^"\']+)["\']\s*\)',
                re.IGNORECASE,
            ),
            "handler": lambda m: (m.group(1), "kem", False, None),
        },
        {
            "name": "Java MessageDigest",
            "language": "java",
            "regex": re.compile(
                r'MessageDigest\.getInstance\s*\(\s*["\']([^"\']+)["\']\s*\)',
                re.IGNORECASE,
            ),
            "handler": lambda m: (m.group(1), "hash", False, None),
        },
        {
            "name": "Java Key Generator Initialize",
            "language": "java",
            "regex": re.compile(
                r'initialize\s*\(\s*(\d+)\s*\)', re.IGNORECASE
            ),
            "handler": lambda m: ("KEYGEN", "kem", False, None),
        },
        # JavaScript / TypeScript / Node.js
        {
            "name": "JS/TS Crypto CreateHash",
            "language": "javascript",
            "regex": re.compile(
                r'crypto\.createHash\s*\(\s*["\'](md5|sha1|sha256|sha512)["\']\s*\)', re.IGNORECASE
            ),
            "handler": lambda m: (m.group(1).upper(), "hash", False, None),
        },
        {
            "name": "JS/TS Crypto CreateCipher",
            "language": "javascript",
            "regex": re.compile(
                r'crypto\.createCipher(?:iv)?\s*\(\s*["\']([^"\']+)["\']', re.IGNORECASE
            ),
            "handler": lambda m: (m.group(1).upper(), "block-cipher", False, None),
        },
        {
            "name": "JS/TS JWT Sign Algorithm",
            "language": "javascript",
            "regex": re.compile(
                r'jwt\.sign\s*\([^)]*algorithm:\s*["\']([^"\']+)["\']', re.IGNORECASE
            ),
            "handler": lambda m: (m.group(1).upper(), "signature", False, None),
        },
        {
            "name": "WebCrypto Subtle API",
            "language": "javascript",
            "regex": re.compile(
                r'subtle\.(?:encrypt|decrypt|generateKey|sign|digest)\s*\(\s*\{?\s*name:\s*["\']([^"\']+)["\']', re.IGNORECASE
            ),
            "handler": lambda m: (m.group(1).upper(), "kem", False, None),
        },
        {
            "name": "Bcrypt Password Hashing",
            "language": "javascript",
            "regex": re.compile(
                r'bcrypt(?:js)?\.(?:hash|compare|genSalt)\s*\(|import\s+.*bcrypt', re.IGNORECASE
            ),
            "handler": lambda m: ("BCRYPT", "hash", False, None),
        },
        {
            "name": "Node/WebCrypto CSPRNG Random Bytes",
            "language": "javascript",
            "regex": re.compile(
                r'(?:randomBytes|getRandomValues)\s*\(', re.IGNORECASE
            ),
            "handler": lambda m: ("CSPRNG", "csprng", False, None),
        },
        {
            "name": "Node Crypto CreateHmac",
            "language": "javascript",
            "regex": re.compile(
                r'crypto\.createHmac\s*\(\s*["\']([^"\']+)["\']', re.IGNORECASE
            ),
            "handler": lambda m: (f"HMAC-{m.group(1).upper()}", "hash", False, None),
        },
        # Python
        {
            "name": "Python JWT Encode",
            "language": "python",
            "regex": re.compile(
                r'jwt\.encode\s*\([^)]*algorithm\s*=\s*["\']([^"\']+)["\']',
                re.IGNORECASE,
            ),
            "handler": lambda m: (m.group(1), "signature", False, None),
        },
        {
            "name": "Python RSA Key Generation",
            "language": "python",
            "regex": re.compile(
                r"rsa\.generate_private_key\s*\([^)]*key_size\s*=\s*(\d+)",
                re.IGNORECASE,
            ),
            "handler": lambda m: (
                f"RSA-{m.group(1)}",
                "kem",
                False,
                None,
            ),
        },
        {
            "name": "Python Hashlib",
            "language": "python",
            "regex": re.compile(
                r"hashlib\.(md5|sha1|sha256|sha512)\s*\(", re.IGNORECASE
            ),
            "handler": lambda m: (m.group(1).upper(), "hash", False, None),
        },
        # Go
        {
            "name": "Go RSA GenerateKey",
            "language": "go",
            "regex": re.compile(
                r"rsa\.GenerateKey\s*\([^,]+,\s*(\d+)\)", re.IGNORECASE
            ),
            "handler": lambda m: (
                f"RSA-{m.group(1)}",
                "kem",
                False,
                None,
            ),
        },
        {
            "name": "Go ECDSA GenerateKey",
            "language": "go",
            "regex": re.compile(
                r"ecdsa\.GenerateKey\s*\([^)]*\)", re.IGNORECASE
            ),
            "handler": lambda m: ("ECDSA-P256", "signature", False, None),
        },
        {
            "name": "Go MD5 / SHA1",
            "language": "go",
            "regex": re.compile(
                r"(md5|sha1)\.New\s*\(\)", re.IGNORECASE
            ),
            "handler": lambda m: (m.group(1).upper(), "hash", False, None),
        },
        # C/C++
        {
            "name": "C/C++ OpenSSL RSA",
            "language": "c",
            "regex": re.compile(
                r"RSA_generate_key\s*\(\s*(\d+)", re.IGNORECASE
            ),
            "handler": lambda m: (
                f"RSA-{m.group(1)}",
                "kem",
                False,
                None,
            ),
        },
        {
            "name": "C/C++ MD5 Init",
            "language": "c",
            "regex": re.compile(r"MD5_Init\s*\(", re.IGNORECASE),
            "handler": lambda m: ("MD5", "hash", False, None),
        },
    ]

    def __init__(self, rules_path: Optional[str] = None):
        if rules_path is None:
            base_dir = Path(__file__).parent
            rules_path = str(base_dir / "rules" / "crypto_rules.yaml")
        self.rules_path = rules_path

    def scan_directory(
        self,
        target_dir: str,
        progress_callback: Optional[Callable[[str, int, int, int], None]] = None,
    ) -> List[ASTScanFinding]:
        """
        Scans the target directory using semgrep if available, falling back to regex engine.
        progress_callback: (file_rel_path, current_file_index, total_files, lines_scanned_so_far)
        """
        findings: List[ASTScanFinding] = []
        target_path = Path(target_dir).resolve()

        if not target_path.exists():
            return findings

        # Try Semgrep first if installed
        semgrep_findings = self._try_semgrep_scan(target_path)
        if semgrep_findings is not None:
            findings.extend(semgrep_findings)

        # Fallback / complementary pattern scan
        regex_findings = self._fallback_regex_scan(target_path, progress_callback=progress_callback)
        
        # Deduplicate findings based on file_path and line_number
        existing_keys = {(f.file_path, f.line_number) for f in findings}
        for rf in regex_findings:
            if (rf.file_path, rf.line_number) not in existing_keys:
                findings.append(rf)
                existing_keys.add((rf.file_path, rf.line_number))

        return findings

    def _try_semgrep_scan(self, target_path: Path) -> Optional[List[ASTScanFinding]]:
        """Executes semgrep CLI if present."""
        try:
            cmd = [
                "semgrep",
                "scan",
                "--config",
                self.rules_path,
                "--json",
                "--quiet",
                str(target_path),
            ]
            result = subprocess.run(
                cmd,
                capture_output=True,
                text=True,
                timeout=20,
            )
            if result.returncode == 0 and result.stdout:
                data = json.loads(result.stdout)
                findings: List[ASTScanFinding] = []
                for item in data.get("results", []):
                    path = item.get("path", "")
                    start = item.get("start", {}).get("line", 1)
                    code = item.get("extra", {}).get("lines", "")
                    meta = item.get("extra", {}).get("metadata", {})
                    algo = meta.get("algorithm", "UNKNOWN")
                    primitive = meta.get("primitive", "asymmetric")

                    finding = ASTScanFinding(
                        file_path=path,
                        line_number=start,
                        code_snippet=code,
                        algorithm=algo,
                        primitive_class=primitive,
                        language=item.get("extra", {}).get("language", "unknown"),
                        raw_match=code,
                    )
                    findings.append(finding)
                return findings
        except (FileNotFoundError, subprocess.SubprocessError, json.JSONDecodeError):
            pass
        return None

    def _fallback_regex_scan(
        self,
        target_path: Path,
        progress_callback: Optional[Callable[[str, int, int, int], None]] = None,
    ) -> List[ASTScanFinding]:
        """Pure Python fallback regex scanner with live progress reporting."""
        findings: List[ASTScanFinding] = []
        valid_exts = {
            ".java",
            ".py",
            ".go",
            ".c",
            ".cpp",
            ".h",
            ".hpp",
            ".sql",
            ".ini",
            ".txt",
            ".json",
            ".yaml",
            ".yml",
            ".js",
            ".ts",
        }

        file_list: List[Path] = []
        for root, dirs, files in os.walk(target_path):
            dirs[:] = [
                d for d in dirs
                if not d.startswith(".") and d not in ("node_modules", "__pycache__", "venv", ".venv", "build", "dist")
            ]
            for file_name in files:
                ext = Path(file_name).suffix.lower()
                if ext in valid_exts:
                    file_list.append(Path(root) / file_name)

        total_files = len(file_list)
        accumulated_lines = 0

        for idx, full_path in enumerate(file_list, start=1):
            try:
                rel_path = str(full_path.relative_to(target_path))
            except ValueError:
                rel_path = str(full_path)

            try:
                with open(full_path, "r", encoding="utf-8", errors="ignore") as f:
                    lines = f.readlines()
            except Exception:
                lines = []

            accumulated_lines += len(lines)

            if progress_callback:
                progress_callback(rel_path, idx, total_files, accumulated_lines)

            for line_idx, line in enumerate(lines, start=1):
                for pattern in self.FALLBACK_PATTERNS:
                    match = pattern["regex"].search(line)
                    if match:
                        algo, prim, is_var, var_name = pattern["handler"](match)
                        
                        key_len = None
                        key_match = re.search(r"(\d{3,4})", algo)
                        if key_match:
                            try:
                                key_len = int(key_match.group(1))
                            except ValueError:
                                pass

                        finding = ASTScanFinding(
                            file_path=str(full_path),
                            line_number=line_idx,
                            code_snippet=line,
                            algorithm=algo,
                            primitive_class=prim,
                            key_length=key_len,
                            is_variable=is_var,
                            variable_name=var_name,
                            language=pattern["language"],
                            raw_match=match.group(0),
                        )
                        findings.append(finding)
        return findings

