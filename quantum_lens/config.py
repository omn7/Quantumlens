"""
QuantumLens CLI Configuration Manager (~/.qlens/config.json)
Enforces secure token resolution priority and restricted permissions (chmod 600 on POSIX).
"""
import os
import json
import stat
from pathlib import Path
from typing import Dict, Any, Optional

PUBLIC_DASHBOARD_URL = os.getenv("PUBLIC_BASE_URL", "https://quantumlens1.vercel.app")
DEFAULT_API_URL = os.getenv("PUBLIC_BASE_URL", "https://quantumlens1.vercel.app")
CONFIG_DIR_NAME = ".qlens"
CONFIG_FILE_NAME = "config.json"

DEFAULT_SHELF_LIFE_X = 10.0
DEFAULT_MIGRATION_TIME_Y = 5.0
DEFAULT_CRQC_TIMELINE_Z = 8.0
DEFAULT_PORT = 8000
DEFAULT_HOST = "127.0.0.1"

OLLAMA_PRIMARY_MODEL = "qwen2.5-coder:1.5b"
OLLAMA_FALLBACK_MODEL = "qwen2.5-coder:0.5b"
OLLAMA_ENDPOINT = "http://localhost:11434"
OLLAMA_TIMEOUT_SECONDS = 3.0

SQL_SIG_MIN_BYTES = 2420
SQL_BTREE_INDEX_LIMIT_BYTES = 767
SQL_BTREE_LARGE_INDEX_LIMIT_BYTES = 3072
COOKIE_BYTE_LIMIT = 4096
JWT_ASYMMETRIC_TOKEN_ESTIMATED_SIZE = 5120
DEFAULT_MTU_BYTES = 1500
PQC_HANDSHAKE_ESTIMATED_BYTES = 4096
MCU_RAM_THRESHOLD_KB = 64
ML_DSA_MIN_RAM_REQUIRED_KB = 128

PQC_MIGRATION_MAP = {
    "RSA-2048": {
        "target": "NIST FIPS 203 (ML-KEM-768 / FIPS 204 ML-DSA-65)",
        "type": "asymmetric",
        "pqc_class": "hybrid_kem_sig",
        "quantum_safe": "False",
    },
    "RSA": {
        "target": "NIST FIPS 203 (ML-KEM-768 / FIPS 204 ML-DSA-65)",
        "type": "asymmetric",
        "pqc_class": "hybrid_kem_sig",
        "quantum_safe": "False",
    },
    "ECDSA-P256": {
        "target": "NIST FIPS 204 (ML-DSA-65)",
        "type": "asymmetric",
        "pqc_class": "sig",
        "quantum_safe": "False",
    },
    "ECDSA": {
        "target": "NIST FIPS 204 (ML-DSA-65)",
        "type": "asymmetric",
        "pqc_class": "sig",
        "quantum_safe": "False",
    },
    "ECDH": {
        "target": "NIST FIPS 203 (ML-KEM-768)",
        "type": "asymmetric",
        "pqc_class": "kem",
        "quantum_safe": "False",
    },
    "AES-128-CBC": {
        "target": "NIST FIPS 197 AES-256-GCM",
        "type": "symmetric",
        "pqc_class": "block_cipher",
        "quantum_safe": "False",
    },
    "AES-128": {
        "target": "NIST FIPS 197 AES-256-GCM",
        "type": "symmetric",
        "pqc_class": "block_cipher",
        "quantum_safe": "False",
    },
    "AES-256-GCM": {
        "target": "NIST FIPS 197 AES-256-GCM",
        "type": "symmetric",
        "pqc_class": "block_cipher",
        "quantum_safe": "True",
    },
    "ML-KEM-768": {
        "target": "NIST FIPS 203 (ML-KEM-768)",
        "type": "asymmetric",
        "pqc_class": "kem",
        "quantum_safe": "True",
    },
    "ML-DSA-65": {
        "target": "NIST FIPS 204 (ML-DSA-65)",
        "type": "asymmetric",
        "pqc_class": "sig",
        "quantum_safe": "True",
    },
    "SHA-1": {
        "target": "NIST SHA3-256 / FIPS 205 (SLH-DSA)",
        "type": "hash",
        "pqc_class": "hash_sig",
        "quantum_safe": "False",
    },
    "MD5": {
        "target": "NIST SHA3-256",
        "type": "hash",
        "pqc_class": "hash",
        "quantum_safe": "False",
    },
    "3DES": {
        "target": "NIST FIPS 197 AES-256-GCM",
        "type": "symmetric",
        "pqc_class": "block_cipher",
        "quantum_safe": "False",
    },
}


def get_config_dir() -> Path:
    """Returns path to ~/.qlens configuration directory."""
    config_dir = Path.home() / CONFIG_DIR_NAME
    config_dir.mkdir(parents=True, exist_ok=True)
    return config_dir


def get_config_path() -> Path:
    """Returns path to ~/.qlens/config.json."""
    return get_config_dir() / CONFIG_FILE_NAME


def load_config() -> Dict[str, Any]:
    """Loads configuration dictionary from ~/.qlens/config.json."""
    config_path = get_config_path()
    if not config_path.exists():
        return {"api_url": DEFAULT_API_URL, "token": None}
    
    try:
        with open(config_path, "r", encoding="utf-8") as f:
            data = json.load(f)
            if not isinstance(data, dict):
                return {"api_url": DEFAULT_API_URL, "token": None}
            return data
    except Exception:
        return {"api_url": DEFAULT_API_URL, "token": None}


def save_config(config_data: Dict[str, Any]) -> Path:
    """
    Saves configuration dictionary to ~/.qlens/config.json and sets chmod 600
    restricted file permissions on POSIX systems.
    """
    config_path = get_config_path()
    with open(config_path, "w", encoding="utf-8") as f:
        json.dump(config_data, f, indent=2)
    
    # Enforce user-only read/write permissions (chmod 600) on POSIX
    if os.name == "posix":
        try:
            os.chmod(config_path, stat.S_IRUSR | stat.S_IWUSR)
        except Exception:
            pass
            
    return config_path


def clear_config() -> bool:
    """Removes ~/.qlens/config.json if it exists."""
    config_path = get_config_path()
    if config_path.exists():
        try:
            config_path.unlink()
            return True
        except Exception:
            return False
    return False


def get_active_token() -> Optional[str]:
    """
    Resolves Personal Access Token according to priority:
    1. QLENS_API_KEY environment variable
    2. ~/.qlens/config.json token
    """
    env_token = os.environ.get("QLENS_API_KEY")
    if env_token and env_token.strip():
        return env_token.strip()
        
    config = load_config()
    token = config.get("token")
    if token and str(token).strip():
        return str(token).strip()
        
    return None


def get_api_url() -> str:
    """
    Resolves API Base URL according to priority:
    1. QLENS_API_URL environment variable
    2. ~/.qlens/config.json api_url
    3. Default http://127.0.0.1:8000
    """
    env_url = os.environ.get("QLENS_API_URL")
    if env_url and env_url.strip():
        return env_url.strip().rstrip("/")
        
    config = load_config()
    url = config.get("api_url")
    if url and str(url).strip():
        return str(url).strip().rstrip("/")
        
    return DEFAULT_API_URL
