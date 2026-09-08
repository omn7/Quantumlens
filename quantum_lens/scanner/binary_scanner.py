"""
Dynamic ELF and PE binary symbol inspector for discovering cryptographic shared objects.
"""
import os
import re
from pathlib import Path
from typing import List, Dict, Any, Optional, Callable

try:
    from elftools.elf.elffile import ELFFile
    HAS_ELFTOOLS = True
except ImportError:
    HAS_ELFTOOLS = False

try:
    import pefile
    HAS_PEFILE = True
except ImportError:
    HAS_PEFILE = False


class BinaryFinding:
    """Dataclass for cryptographic binary dependencies found in target directories."""

    def __init__(
        self,
        file_path: str,
        binary_type: str,  # ELF, PE, DYLIB
        crypto_libraries: List[str],
        imported_symbols: List[str],
    ):
        self.file_path = file_path
        self.binary_type = binary_type
        self.crypto_libraries = crypto_libraries
        self.imported_symbols = imported_symbols

    def to_dict(self) -> Dict[str, Any]:
        return {
            "file_path": self.file_path,
            "binary_type": self.binary_type,
            "crypto_libraries": self.crypto_libraries,
            "imported_symbols": self.imported_symbols,
        }


class BinaryScanner:
    """Audits dynamic binary dependencies for cryptographic shared objects."""

    KNOWN_CRYPTO_LIBS = [
        "libcrypto.so",
        "libssl.so",
        "libmbedcrypto.so",
        "libgnutls.so",
        "libnss3.so",
        "bcrypt.dll",
        "ncrypt.dll",
        "advapi32.dll",
        "ssleay32.dll",
        "libeay32.dll",
    ]

    KNOWN_CRYPTO_SYMBOLS = [
        "EVP_EncryptInit",
        "EVP_DecryptInit",
        "RSA_generate_key",
        "EC_KEY_new",
        "AES_encrypt",
        "MD5_Init",
        "SHA256_Init",
        "BCryptEncrypt",
        "BCryptGenerateSymmetricKey",
        "mbedtls_pk_encrypt",
    ]

    def scan_directory(
        self,
        target_dir: str,
        progress_callback: Optional[Callable[[str, int, int], None]] = None,
    ) -> List[BinaryFinding]:
        """Scans directory for ELF / PE binaries and dynamic shared libraries."""
        findings: List[BinaryFinding] = []
        target_path = Path(target_dir).resolve()

        if not target_path.exists():
            return findings

        binary_files: List[Path] = []
        for root, dirs, files in os.walk(target_path):
            dirs[:] = [
                d for d in dirs
                if not d.startswith(".") and d not in ("node_modules", "__pycache__", "venv", ".venv", "build", "dist")
            ]
            for file_name in files:
                full_path = Path(root) / file_name
                if (
                    file_name.endswith((".so", ".dll", ".exe", ".dylib", ".bin", ".elf"))
                    or self._is_binary_magic(full_path)
                ):
                    binary_files.append(full_path)

        total_binaries = len(binary_files)
        for idx, full_path in enumerate(binary_files, start=1):
            try:
                rel_path = str(full_path.relative_to(target_path))
            except ValueError:
                rel_path = str(full_path)

            if progress_callback:
                progress_callback(rel_path, idx, total_binaries)

            finding = self.inspect_binary(str(full_path))
            if finding and (finding.crypto_libraries or finding.imported_symbols):
                findings.append(finding)

        return findings

    def inspect_binary(self, file_path: str) -> Optional[BinaryFinding]:
        """Inspects a single binary file using available parsers or fallback string scanning."""
        if not os.path.isfile(file_path):
            return None

        if HAS_ELFTOOLS:
            try:
                with open(file_path, "rb") as f:
                    elf = ELFFile(f)
                    libs: List[str] = []
                    symbols: List[str] = []

                    dynamic_sec = elf.get_section_by_name(".dynamic")
                    if dynamic_sec:
                        for tag in dynamic_sec.iter_tags():
                            if tag.entry.d_tag == "DT_NEEDED":
                                lib_name = tag.needed
                                if any(clib in lib_name.lower() for clib in self.KNOWN_CRYPTO_LIBS):
                                    libs.append(lib_name)

                    dynsym = elf.get_section_by_name(".dynsym")
                    if dynsym:
                        for sym in dynsym.iter_symbols():
                            if sym.name in self.KNOWN_CRYPTO_SYMBOLS:
                                symbols.append(sym.name)

                    return BinaryFinding(
                        file_path=file_path,
                        binary_type="ELF",
                        crypto_libraries=list(set(libs)),
                        imported_symbols=list(set(symbols)),
                    )
            except Exception:
                pass

        if HAS_PEFILE:
            try:
                pe = pefile.PE(file_path)
                libs = []
                symbols = []

                if hasattr(pe, "DIRECTORY_ENTRY_IMPORT"):
                    for entry in pe.DIRECTORY_ENTRY_IMPORT:
                        dll_name = entry.dll.decode("utf-8", errors="ignore").lower()
                        if any(clib in dll_name for clib in self.KNOWN_CRYPTO_LIBS):
                            libs.append(dll_name)

                        for imp in entry.imports:
                            if imp.name:
                                name = imp.name.decode("utf-8", errors="ignore")
                                if name in self.KNOWN_CRYPTO_SYMBOLS:
                                    symbols.append(name)

                return BinaryFinding(
                    file_path=file_path,
                    binary_type="PE",
                    crypto_libraries=list(set(libs)),
                    imported_symbols=list(set(symbols)),
                )
            except Exception:
                pass

        return self._string_fallback_scan(file_path)

    def _string_fallback_scan(self, file_path: str) -> Optional[BinaryFinding]:
        """Fallback scanner using regex on binary string contents."""
        try:
            with open(file_path, "rb") as f:
                content = f.read(1024 * 1024)

            content_str = content.decode("ascii", errors="ignore")
            found_libs = [
                lib for lib in self.KNOWN_CRYPTO_LIBS if lib.lower() in content_str.lower()
            ]
            found_syms = [
                sym for sym in self.KNOWN_CRYPTO_SYMBOLS if sym in content_str
            ]

            if found_libs or found_syms:
                return BinaryFinding(
                    file_path=file_path,
                    binary_type="BINARY",
                    crypto_libraries=found_libs,
                    imported_symbols=found_syms,
                )
        except Exception:
            pass
        return None

    def _is_binary_magic(self, file_path: Path) -> bool:
        """Determines if a file has ELF or PE magic bytes."""
        try:
            with open(file_path, "rb") as f:
                header = f.read(4)
                return header.startswith(b"\x7fELF") or header.startswith(b"MZ")
        except Exception:
            return False
