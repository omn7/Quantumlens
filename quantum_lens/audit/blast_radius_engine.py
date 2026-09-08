"""
5-Area Non-Encryption PQC Architectural Blast-Radius Audit Engine.
Evaluates database storage, web tokens, network connections, code architecture, and edge devices.
"""
import os
import re
from pathlib import Path
from typing import List, Dict, Any, Optional, Callable

from quantum_lens.config import (
    SQL_SIG_MIN_BYTES,
    SQL_BTREE_INDEX_LIMIT_BYTES,
    SQL_BTREE_LARGE_INDEX_LIMIT_BYTES,
    COOKIE_BYTE_LIMIT,
    JWT_ASYMMETRIC_TOKEN_ESTIMATED_SIZE,
    DEFAULT_MTU_BYTES,
    PQC_HANDSHAKE_ESTIMATED_BYTES,
    MCU_RAM_THRESHOLD_KB,
    ML_DSA_MIN_RAM_REQUIRED_KB,
)


class BlastRadiusAlert:
    """Dataclass representing an architectural blast-radius audit alert."""

    def __init__(
        self,
        area_id: int,
        area_name: str,
        title: str,
        severity: str,
        file_path: str,
        line_number: int,
        code_snippet: str,
        impact_description: str,
        remediation_guidance: str,
        automated_fix_code: Optional[str] = None,
    ):
        self.area_id = area_id
        self.area_name = area_name
        self.title = title
        self.severity = severity
        self.file_path = file_path
        self.line_number = line_number
        self.code_snippet = code_snippet.strip()
        self.impact_description = impact_description
        self.remediation_guidance = remediation_guidance
        self.automated_fix_code = automated_fix_code

    def to_dict(self) -> Dict[str, Any]:
        return {
            "area_id": self.area_id,
            "area_name": self.area_name,
            "title": self.title,
            "severity": self.severity,
            "file_path": self.file_path,
            "line_number": self.line_number,
            "code_snippet": self.code_snippet,
            "impact_description": self.impact_description,
            "remediation_guidance": self.remediation_guidance,
            "automated_fix_code": self.automated_fix_code,
        }


class BlastRadiusEngine:
    """Audits target codebase for non-encryption PQC migration blast-radius failures."""

    def audit_directory(
        self,
        target_dir: str,
        progress_callback: Optional[Callable[[int, str], None]] = None,
    ) -> List[BlastRadiusAlert]:
        """Runs all 5 blast-radius audit checks against target directory with live progress updates."""
        alerts: List[BlastRadiusAlert] = []
        target_path = Path(target_dir).resolve()

        if not target_path.exists():
            return alerts

        areas = [
            (1, "Database Storage (Parking Spot Problem)", self._audit_area_1_database),
            (2, "Web Tokens & Cookies (Postal Weight Limit)", self._audit_area_2_web_tokens),
            (3, "Network Connections (Mail Delivery)", self._audit_area_3_network),
            (4, "Code Architecture (Envelopes vs Secret Safes)", self._audit_area_4_code_architecture),
            (5, "Edge Devices & Hardware (Microcontrollers)", self._audit_area_5_edge_devices),
        ]

        files_data: List[tuple] = []
        for root, dirs, files in os.walk(target_path):
            dirs[:] = [
                d for d in dirs
                if not d.startswith(".") and d not in ("node_modules", "__pycache__", "venv", ".venv", "build", "dist")
            ]
            for file_name in files:
                full_path = Path(root) / file_name
                try:
                    with open(full_path, "r", encoding="utf-8", errors="ignore") as f:
                        lines = f.readlines()
                    files_data.append((str(full_path), lines, "".join(lines)))
                except Exception:
                    continue

        for area_id, area_name, audit_fn in areas:
            if progress_callback:
                progress_callback(area_id, area_name)
            for rel_path, lines, content in files_data:
                alerts.extend(audit_fn(rel_path, lines, content))

        return alerts

    def _audit_area_1_database(
        self, file_path: str, lines: List[str], content: str
    ) -> List[BlastRadiusAlert]:
        """Area 1: Database Storage (The Parking Spot Problem)."""
        alerts: List[BlastRadiusAlert] = []

        if not (
            file_path.endswith((".sql", ".py", ".java", ".go"))
            or "schema" in file_path.lower()
            or "model" in file_path.lower()
        ):
            return alerts

        varchar_pattern = re.compile(
            r"(\b[a-zA-Z0-9_]*(?:sig|signature|pubkey|public_key|key_val)[a-zA-Z0-9_]*\b)\s+VARCHAR\s*\(\s*(\d+)\s*\)",
            re.IGNORECASE,
        )
        index_pattern = re.compile(
            r"(?:INDEX|KEY|UNIQUE)\s+[\w_]+\s*\(\s*`?([a-zA-Z0-9_]+)`?\s*\)", re.IGNORECASE
        )

        for line_idx, line in enumerate(lines, start=1):
            m = varchar_pattern.search(line)
            if m:
                col_name = m.group(1)
                size = int(m.group(2))
                if size < SQL_SIG_MIN_BYTES:
                    alerts.append(
                        BlastRadiusAlert(
                            area_id=1,
                            area_name="Database Storage (The Parking Spot Problem)",
                            title=f"Insufficient VARCHAR Column Size ({col_name})",
                            severity="HIGH",
                            file_path=file_path,
                            line_number=line_idx,
                            code_snippet=line,
                            impact_description=(
                                f"Column '{col_name}' defined as VARCHAR({size}). ML-DSA-44 signatures require ~2,420 bytes. "
                                f"Post-quantum migration will cause fatal database truncation errors."
                            ),
                            remediation_guidance="Modify column data type from VARCHAR to TEXT or BLOB.",
                            automated_fix_code=f"ALTER TABLE table_name MODIFY COLUMN {col_name} TEXT;",
                        )
                    )

            idx_m = index_pattern.search(line)
            if idx_m:
                col = idx_m.group(1)
                if any(k in col.lower() for k in ["sig", "key", "pubkey", "token"]):
                    alerts.append(
                        BlastRadiusAlert(
                            area_id=1,
                            area_name="Database Storage (The Parking Spot Problem)",
                            title=f"B-Tree Index Overflow Risk ({col})",
                            severity="HIGH",
                            file_path=file_path,
                            line_number=line_idx,
                            code_snippet=line,
                            impact_description=(
                                f"Column '{col}' indexed via B-tree. Multi-KB PQC keys/signatures exceed InnoDB 767/3072-byte "
                                "prefix index limits, triggering Index Key Length Too Long errors."
                            ),
                            remediation_guidance="Remove B-tree index or store key hashes for indexing instead of raw keys.",
                            automated_fix_code=f"ALTER TABLE table_name DROP INDEX index_on_{col};",
                        )
                    )

        return alerts

    def _audit_area_2_web_tokens(
        self, file_path: str, lines: List[str], content: str
    ) -> List[BlastRadiusAlert]:
        """Area 2: Web Tokens & Cookies (The Postal Weight Limit)."""
        alerts: List[BlastRadiusAlert] = []

        jwt_patterns = [
            (re.compile(r'algorithm\s*=\s*["\'](RS256|ES256|PS256)["\']', re.IGNORECASE), "Asymmetric JWT Cookie Inflation"),
            (re.compile(r'jwt\.encode\s*\(.*["\']RS256["\']', re.IGNORECASE), "Asymmetric JWT Cookie Inflation"),
            (re.compile(r'cookie\s*\(\s*["\']session["\'].*jwt', re.IGNORECASE), "JWT Cookie Binding"),
        ]

        for line_idx, line in enumerate(lines, start=1):
            for pattern, title in jwt_patterns:
                if pattern.search(line):
                    alerts.append(
                        BlastRadiusAlert(
                            area_id=2,
                            area_name="Web Tokens & Cookies (The Postal Weight Limit)",
                            title=title,
                            severity="CRITICAL",
                            file_path=file_path,
                            line_number=line_idx,
                            code_snippet=line,
                            impact_description=(
                                f"Asymmetric web tokens expand payload size to ~2.7 KB. PQC signatures (ML-DSA) will push tokens >4 KB, "
                                f"breaching browser 4 KB cookie caps and triggering proxy '413 Payload Too Large' drops."
                            ),
                            remediation_guidance="Migrate from client-side asymmetric JWT cookies to server-side session stores with opaque UUID tokens.",
                            automated_fix_code=(
                                "# Blueprint: Opaque UUID Token Session Store\n"
                                "session_token = str(uuid.uuid4())\n"
                                "cache.set(f'session:{session_token}', user_payload, ttl=3600)\n"
                                "response.set_cookie('session_token', session_token, httponly=True)"
                            ),
                        )
                    )
                    break

        return alerts

    def _audit_area_3_network(
        self, file_path: str, lines: List[str], content: str
    ) -> List[BlastRadiusAlert]:
        """Area 3: Network Connections (The Chopped-Up Mail Delivery)."""
        alerts: List[BlastRadiusAlert] = []

        net_patterns = [
            (re.compile(r"socket\.SOCK_DGRAM", re.IGNORECASE), "UDP Socket Fragmentation Risk"),
            (re.compile(r"ListenUDP\s*\(", re.IGNORECASE), "Go UDP Socket Fragmentation Risk"),
            (re.compile(r"ssl\.create_default_context", re.IGNORECASE), "TLS Config Lacks RFC 8879 Compression"),
        ]

        for line_idx, line in enumerate(lines, start=1):
            for pattern, title in net_patterns:
                if pattern.search(line):
                    alerts.append(
                        BlastRadiusAlert(
                            area_id=3,
                            area_name="Network Connections (The Chopped-Up Mail Delivery)",
                            title=title,
                            severity="HIGH",
                            file_path=file_path,
                            line_number=line_idx,
                            code_snippet=line,
                            impact_description=(
                                f"UDP or uncompressed TLS configuration detected. PQC handshakes (3,000–5,000+ bytes) breach standard "
                                f"1,500-byte MTUs. On UDP protocols, packet fragmentation leads to silent connection drops."
                            ),
                            remediation_guidance="Enable RFC 8879 Certificate Compression and TLS 1.3 session resumption.",
                            automated_fix_code=(
                                "# Enable RFC 8879 TLS Certificate Compression\n"
                                "context.set_ciphers('DEFAULT:@SECLEVEL=2')\n"
                                "# Enable cert_compression in TLS context"
                            ),
                        )
                    )
                    break

        return alerts

    def _audit_area_4_code_architecture(
        self, file_path: str, lines: List[str], content: str
    ) -> List[BlastRadiusAlert]:
        """Area 4: Code Architecture (Envelopes vs. Secret Safes)."""
        alerts: List[BlastRadiusAlert] = []

        code_patterns = [
            (re.compile(r'Cipher\.getInstance\s*\(\s*["\']RSA', re.IGNORECASE), "Direct Asymmetric RSA Cipher Instance"),
            (re.compile(r'cipher\.doFinal\s*\(', re.IGNORECASE), "Direct Asymmetric Payload Encryption Call"),
            (re.compile(r'PKCS1_v1_5\.new\s*\(', re.IGNORECASE), "Direct RSA Encryption Wrapper"),
        ]

        for line_idx, line in enumerate(lines, start=1):
            for pattern, title in code_patterns:
                if pattern.search(line):
                    alerts.append(
                        BlastRadiusAlert(
                            area_id=4,
                            area_name="Code Architecture (Envelopes vs. Secret Safes)",
                            title=title,
                            severity="CRITICAL",
                            file_path=file_path,
                            line_number=line_idx,
                            code_snippet=line,
                            impact_description=(
                                "Direct asymmetric encryption call detected. NIST ML-KEM (FIPS 203) is strictly a Key Encapsulation Mechanism "
                                "and CANNOT encrypt arbitrary payload data directly."
                            ),
                            remediation_guidance="Wrap cipher in a hybrid KEM/DEM construction: ML-KEM-768 for key establishment + AES-256-GCM for payload encryption.",
                            automated_fix_code=(
                                "// Hybrid KEM/DEM Scheme\n"
                                "SecretKey sharedKey = kem.encapsulate(recipientPublicKey);\n"
                                "Cipher dem = Cipher.getInstance(\"AES/GCM/NoPadding\");\n"
                                "dem.init(Cipher.ENCRYPT_MODE, sharedKey);\n"
                                "byte[] encryptedPayload = dem.doFinal(plaintext);"
                            ),
                        )
                    )
                    break

        return alerts

    def _audit_area_5_edge_devices(
        self, file_path: str, lines: List[str], content: str
    ) -> List[BlastRadiusAlert]:
        """Area 5: Edge Devices & Hardware (Heavy Software on a Calculator)."""
        alerts: List[BlastRadiusAlert] = []

        if not file_path.endswith((".ini", ".h", ".hpp", ".c", ".cpp", ".txt")):
            return alerts

        ram_patterns = [
            re.compile(r"board_build\.ram\s*=\s*(\d+)", re.IGNORECASE),
            re.compile(r"#define\s+SYSTEM_RAM_KB\s+(\d+)", re.IGNORECASE),
            re.compile(r"ram_size_kb\s*=\s*(\d+)", re.IGNORECASE),
        ]

        for line_idx, line in enumerate(lines, start=1):
            for pattern in ram_patterns:
                m = pattern.search(line)
                if m:
                    ram_kb = int(m.group(1))
                    if ram_kb <= MCU_RAM_THRESHOLD_KB:
                        alerts.append(
                            BlastRadiusAlert(
                                area_id=5,
                                area_name="Edge Devices & Hardware (Heavy Software on a Calculator)",
                                title=f"Constrained MCU Memory ({ram_kb} KB RAM)",
                                severity="CRITICAL",
                                file_path=file_path,
                                line_number=line_idx,
                                code_snippet=line,
                                impact_description=(
                                    f"Embedded RAM defined as {ram_kb} KB. ML-DSA polynomial signature calculations require 30–60 KB "
                                    f"active stack RAM, which will cause microcontroller stack overflows."
                                ),
                                remediation_guidance="Offload PQC signatures to edge gateway or replace lattice signatures with stateful hash signatures (LMS/XMSS / FIPS 205).",
                                automated_fix_code=(
                                    "# Use Stateful Hash Signatures for Embedded Devices (FIPS 205 LMS/XMSS)\n"
                                    "#define USE_LMS_XMSS_SIGNATURES 1\n"
                                    "#define PQC_OFFLOAD_TO_GATEWAY 1"
                                ),
                            )
                        )

        return alerts
