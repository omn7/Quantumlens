"""
Air-gapped local Ollama client with JSON enforcement and graceful offline fallback.
"""
import json
import requests
from typing import Dict, Any, Optional

from ecdat.config import (
    OLLAMA_ENDPOINT,
    OLLAMA_PRIMARY_MODEL,
    OLLAMA_FALLBACK_MODEL,
    OLLAMA_TIMEOUT_SECONDS,
)


class OllamaClient:
    """Client for local air-gapped Ollama instance."""

    def __init__(
        self,
        endpoint: str = OLLAMA_ENDPOINT,
        primary_model: str = OLLAMA_PRIMARY_MODEL,
        fallback_model: str = OLLAMA_FALLBACK_MODEL,
        timeout: float = OLLAMA_TIMEOUT_SECONDS,
    ):
        self.endpoint = endpoint
        self.primary_model = primary_model
        self.fallback_model = fallback_model
        self.timeout = timeout
        self._available: Optional[bool] = None

    def is_available(self) -> bool:
        """Checks if local Ollama server is reachable."""
        if self._available is not None:
            return self._available

        try:
            # Check Ollama tags or simple ping
            tags_url = self.endpoint.replace("/api/chat", "/api/tags")
            res = requests.get(tags_url, timeout=1.5)
            if res.status_code == 200:
                self._available = True
                return True
        except Exception:
            pass

        self._available = False
        return False

    def chat_json(
        self,
        user_prompt: str,
        system_prompt: str = "You are a cybersecurity PQC AI assistant. Respond strictly in valid JSON.",
        model: Optional[str] = None,
    ) -> Optional[Dict[str, Any]]:
        """Sends a JSON-enforced chat request to local Ollama."""
        if not self.is_available():
            return None

        target_model = model or self.primary_model

        payload = {
            "model": target_model,
            "format": "json",
            "stream": False,
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
        }

        try:
            response = requests.post(self.endpoint, json=payload, timeout=self.timeout)
            if response.status_code == 200:
                result = response.json()
                content = result.get("message", {}).get("content", "{}")
                return json.loads(content)
        except Exception:
            # Try fallback model if primary fails
            if target_model != self.fallback_model:
                return self.chat_json(user_prompt, system_prompt, model=self.fallback_model)

        return None
