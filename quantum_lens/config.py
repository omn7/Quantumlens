"""
Configuration constants and thresholds for QuantumLens.
"""
from typing import Dict, Any

# Default Mosca's Theorem parameters (in years)
DEFAULT_SHELF_LIFE_X: float = 10.0
DEFAULT_MIGRATION_TIME_Y: float = 5.0
DEFAULT_CRQC_TIMELINE_Z: float = 8.0

# Server defaults
DEFAULT_PORT: int = 8000
DEFAULT_HOST: str = "127.0.0.1"

# Ollama AI Co-pilot settings
OLLAMA_ENDPOINT: str = "http://localhost:11434/api/chat"
OLLAMA_PRIMARY_MODEL: str = "qwen2.5-coder:1.5b"
OLLAMA_FALLBACK_MODEL: str = "qwen2.5-coder:1.5b"
OLLAMA_TIMEOUT_SECONDS: float = 5.0

# 5-Area Blast Radius Thresholds
SQL_SIG_MIN_BYTES: int = 2420  # ML-DSA-44 min signature size (~2420 bytes)
SQL_BTREE_INDEX_LIMIT_BYTES: int = 767  # Classic MySQL B-tree index limit
SQL_BTREE_LARGE_INDEX_LIMIT_BYTES: int = 3072  # Modern InnoDB/Postgres index limit

COOKIE_BYTE_LIMIT: int = 4096  # Browser 4 KB cookie limit
JWT_ASYMMETRIC_TOKEN_ESTIMATED_SIZE: int = 2700  # Asymmetric JWT string size

DEFAULT_MTU_BYTES: int = 1500  # Standard Ethernet MTU
PQC_HANDSHAKE_ESTIMATED_BYTES: int = 4000  # Multi-KB PQC handshake footprint

MCU_RAM_THRESHOLD_KB: int = 64  # Microcontroller RAM ceiling (64 KB)
ML_DSA_MIN_RAM_REQUIRED_KB: int = 30  # Active stack required for ML-DSA calculations

# NIST FIPS PQC Mapping Recommendations
PQC_MIGRATION_MAP: Dict[str, Dict[str, str]] = {
    "RSA-2048": {
        "target": "NIST FIPS 203 (ML-KEM-768) / FIPS 204 (ML-DSA-65)",
        "type": "asymmetric",
        "pqc_class": "kem/signature",
        "quantum_safe": "False",
    },
    "RSA-3096": {
        "target": "NIST FIPS 203 (ML-KEM-768) / FIPS 204 (ML-DSA-65)",
        "type": "asymmetric",
        "pqc_class": "kem/signature",
        "quantum_safe": "False",
    },
    "RSA-4096": {
        "target": "NIST FIPS 203 (ML-KEM-1024) / FIPS 204 (ML-DSA-87)",
        "type": "asymmetric",
        "pqc_class": "kem/signature",
        "quantum_safe": "False",
    },
    "ECDSA-P256": {
        "target": "NIST FIPS 204 (ML-DSA-65)",
        "type": "asymmetric",
        "pqc_class": "signature",
        "quantum_safe": "False",
    },
    "ECDSA-P384": {
        "target": "NIST FIPS 204 (ML-DSA-87)",
        "type": "asymmetric",
        "pqc_class": "signature",
        "quantum_safe": "False",
    },
    "ECDH-P256": {
        "target": "NIST FIPS 203 (ML-KEM-768)",
        "type": "asymmetric",
        "pqc_class": "kem",
        "quantum_safe": "False",
    },
    "AES-128-CBC": {
        "target": "AES-256-GCM (Quantum Resistant Symmetric)",
        "type": "symmetric",
        "pqc_class": "block-cipher",
        "quantum_safe": "False",
    },
    "AES-128-GCM": {
        "target": "AES-256-GCM",
        "type": "symmetric",
        "pqc_class": "block-cipher",
        "quantum_safe": "False",
    },
    "AES-256-GCM": {
        "target": "AES-256-GCM (Compliant)",
        "type": "symmetric",
        "pqc_class": "block-cipher",
        "quantum_safe": "True",
    },
    "SHA-1": {
        "target": "SHA3-256 / SHA-384 / FIPS 205 (SLH-DSA)",
        "type": "hash",
        "pqc_class": "hash",
        "quantum_safe": "False",
    },
    "MD5": {
        "target": "SHA3-256 / SHA-384",
        "type": "hash",
        "pqc_class": "hash",
        "quantum_safe": "False",
    },
    "BCRYPT": {
        "target": "Argon2id (OWASP Recommended Memory-Hard Password KDF)",
        "type": "hash",
        "pqc_class": "hash",
        "quantum_safe": "False",
    },
    "ARGON2": {
        "target": "Argon2id (Compliant Memory-Hard Password KDF)",
        "type": "hash",
        "pqc_class": "hash",
        "quantum_safe": "True",
    },
    "CSPRNG": {
        "target": "NIST SP 800-90A CSPRNG (Compliant)",
        "type": "csprng",
        "pqc_class": "rng",
        "quantum_safe": "True",
    },
    "HMAC-SHA256": {
        "target": "HMAC-SHA3-256 / HMAC-SHA-384",
        "type": "hash",
        "pqc_class": "hash",
        "quantum_safe": "True",
    },
    "RS256": {
        "target": "NIST FIPS 204 (ML-DSA-65) / Ed25519",
        "type": "asymmetric",
        "pqc_class": "signature",
        "quantum_safe": "False",
    },
    "HS256": {
        "target": "HMAC-SHA3-256 (Post-Quantum Symmetric Signature)",
        "type": "symmetric",
        "pqc_class": "signature",
        "quantum_safe": "True",
    },
    "SHA256": {
        "target": "SHA3-256 / SHA-384 (Quantum Resistant Hash)",
        "type": "hash",
        "pqc_class": "hash",
        "quantum_safe": "True",
    },
    "SHA-256": {
        "target": "SHA3-256 / SHA-384 (Quantum Resistant Hash)",
        "type": "hash",
        "pqc_class": "hash",
        "quantum_safe": "True",
    },
    "ML-KEM-768": {
        "target": "NIST FIPS 203 ML-KEM-768 (Native PQC)",
        "type": "asymmetric",
        "pqc_class": "kem",
        "quantum_safe": "True",
    },
    "ML-DSA-65": {
        "target": "NIST FIPS 204 ML-DSA-65 (Native PQC)",
        "type": "asymmetric",
        "pqc_class": "signature",
        "quantum_safe": "True",
    },
}
