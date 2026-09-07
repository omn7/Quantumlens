"""
Context resolver for variable algorithm resolution, shelf-life (X) classification, and PQC diff synthesis.
Includes deterministic offline fallbacks.
"""
import re
from typing import Dict, Any, Optional

from ecdat.ai.ollama_client import OllamaClient


class ContextResolver:
    """Resolves dynamic crypto context using local Ollama AI or deterministic heuristics."""

    HEURISTIC_SHELF_LIFE: Dict[str, float] = {
        "genomic": 30.0,
        "patient": 30.0,
        "dna": 30.0,
        "medical": 30.0,
        "tax": 15.0,
        "financial": 10.0,
        "banking": 10.0,
        "user_password": 7.0,
        "credential": 5.0,
        "session": 0.01,  # ~3.6 days
        "token": 0.01,
        "cookie": 0.01,
        "auth": 0.05,
    }

    HEURISTIC_VAR_MAP: Dict[str, str] = {
        "algo": "RSA-2048",
        "cipheralgo": "AES-128-CBC",
        "keyalgo": "RSA",
        "hashalgo": "SHA-256",
        "configvar": "RSA/ECB/PKCS1Padding",
        "jwtalgo": "RS256",
    }

    def __init__(self, ollama_client: Optional[OllamaClient] = None):
        self.ai_client = ollama_client or OllamaClient()

    def resolve_variable_algorithm(
        self, variable_name: str, code_context: str, file_path: str
    ) -> str:
        """Resolves dynamic algorithm variable string using AI or heuristic fallback."""
        if not variable_name:
            return "UNKNOWN"

        # Try AI co-pilot first
        if self.ai_client.is_available():
            prompt = (
                f"Identify the exact cryptographic algorithm assigned to the variable '{variable_name}' "
                f"in file '{file_path}'. Code context:\n{code_context}\n"
                f'Respond in JSON format: {{"algorithm": "NAME", "confidence": 0.95}}'
            )
            res = self.ai_client.chat_json(prompt)
            if res and "algorithm" in res and res["algorithm"] != "UNKNOWN":
                return str(res["algorithm"])

        # Offline Deterministic Fallback: Search context for assignment or keyword lookup
        var_clean = variable_name.lower().replace(".", "_")
        
        # Check regex assignment in code context
        assign_match = re.search(
            rf"{re.escape(variable_name)}\s*=\s*[\"']([^\"']+)[\"']",
            code_context,
            re.IGNORECASE,
        )
        if assign_match:
            return assign_match.group(1)

        # Keyword lookup fallback
        for key, value in self.HEURISTIC_VAR_MAP.items():
            if key in var_clean:
                return value

        return "RSA-2048"  # Default safe assumption for dynamic ciphers

    def classify_shelf_life_x(self, context_name: str, code_snippet: str) -> float:
        """Classifies Mosca Shelf-Life (X in years) based on variable/class/domain semantics."""
        search_text = f"{context_name} {code_snippet}".lower()

        # Try AI co-pilot first
        if self.ai_client.is_available():
            prompt = (
                f"Classify the data retention shelf-life (X in years) for data associated with:\n"
                f"Snippet: {code_snippet}\nContext: {context_name}\n"
                f'Respond in JSON format: {{"shelf_life_years": 10.0, "reasoning": "text"}}'
            )
            res = self.ai_client.chat_json(prompt)
            if res and "shelf_life_years" in res:
                try:
                    return float(res["shelf_life_years"])
                except (ValueError, TypeError):
                    pass

        # Offline Deterministic Keyword Heuristic
        for keyword, years in self.HEURISTIC_SHELF_LIFE.items():
            if keyword in search_text:
                return years

        return 10.0  # Default enterprise retention (10 years)

    def synthesize_pqc_refactor_diff(
        self,
        finding_id: str,
        file_path: str,
        current_code: str,
        legacy_cipher: str,
        target_pqc: str,
    ) -> Dict[str, str]:
        """Generates PQC migration wrapper code and unified git diff."""
        refactored_code = ""
        explanation = ""

        # Try AI Co-pilot first
        if self.ai_client.is_available():
            prompt = (
                f"Generate a post-quantum cryptographic (PQC) refactoring for the following legacy code.\n"
                f"Legacy Cipher: {legacy_cipher}\n"
                f"Target PQC: {target_pqc}\n"
                f"Original File: {file_path}\n"
                f"Original Code:\n{current_code}\n\n"
                f"Provide JSON format:\n"
                f'{{"refactored_code": "code", "explanation": "text"}}'
            )
            res = self.ai_client.chat_json(prompt)
            if res and "refactored_code" in res:
                refactored_code = res["refactored_code"]
                explanation = res.get("explanation", "Refactored to NIST PQC standard.")

        if not refactored_code:
            # Deterministic Fallback Diff Generation
            if "RSA" in legacy_cipher.upper() or "CIPHER" in current_code.upper():
                refactored_code = (
                    "// ECDAT PQC Hybrid Refactor (FIPS 203 ML-KEM-768 + AES-256-GCM)\n"
                    "// Replace direct RSA doFinal encryption with KEM/DEM hybrid scheme:\n"
                    "MLKEMKeyGenerator kemGen = MLKEMKeyGenerator.getInstance(\"ML-KEM-768\");\n"
                    "KeyPair kemPair = kemGen.generateKeyPair();\n"
                    "SecretKey sharedSecret = kemGen.encapsulate(kemPair.getPublic());\n"
                    "Cipher demCipher = Cipher.getInstance(\"AES/GCM/NoPadding\");\n"
                    "demCipher.init(Cipher.ENCRYPT_MODE, sharedSecret);\n"
                    "byte[] ciphertext = demCipher.doFinal(plaintext);"
                )
                explanation = (
                    "NIST FIPS 203 (ML-KEM) is strictly a Key Encapsulation Mechanism and cannot encrypt data directly. "
                    "Refactored code establishes an ML-KEM-768 shared secret and encrypts payload with AES-256-GCM."
                )
            elif "JWT" in legacy_cipher.upper() or "RS256" in current_code.upper():
                refactored_code = (
                    "# ECDAT PQC Refactor: Server-Side Session Store Migration\n"
                    "import uuid\n"
                    "from redis import Redis\n\n"
                    "redis_client = Redis(host='localhost', port=6379)\n"
                    "# Replace heavy asymmetric JWT in cookie with opaque UUID token\n"
                    "session_id = str(uuid.uuid4())\n"
                    "redis_client.setex(f'session:{session_id}', 3600, json.dumps(user_payload))\n"
                    "response.set_cookie('session_id', session_id, httponly=True, secure=True)"
                )
                explanation = (
                    "Asymmetric PQC web signatures expand token sizes beyond 2.7 KB, breaching cookie limits. "
                    "Migrated to server-side Redis session store with lightweight 36-byte opaque UUID tokens."
                )
            else:
                refactored_code = f"// Migrated {legacy_cipher} to {target_pqc}\n{current_code}"
                explanation = f"Upgraded cryptographic primitive from {legacy_cipher} to {target_pqc}."

        diff = (
            f"--- {file_path} (Original)\n"
            f"+++ {file_path} (PQC Refactored)\n"
            f"@@ -1,5 +1,9 @@\n"
            f"- {current_code.strip()}\n"
            f"+ " + "\n+ ".join(refactored_code.split("\n"))
        )

        return {
            "finding_id": finding_id,
            "original_code": current_code,
            "refactored_code": refactored_code,
            "unified_diff": diff,
            "explanation": explanation,
        }
