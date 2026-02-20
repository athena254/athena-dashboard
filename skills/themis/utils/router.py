"""
OpenRouter client for THEMIS.
Manages free-tier model selection, failover, and API calls.
"""

import os
import time
import httpx
from typing import Optional, Dict, List, Any
from dataclasses import dataclass, field
from enum import Enum


class ModelStatus(Enum):
    AVAILABLE = "available"
    RATE_LIMITED = "rate_limited"
    FAILED = "failed"
    COOLING = "cooling"


@dataclass
class FreeModel:
    """Represents a free-tier model on OpenRouter."""
    id: str
    name: str
    best_for: List[str]
    context_length: int = 4096
    status: ModelStatus = ModelStatus.AVAILABLE
    last_error: Optional[str] = None
    cooldown_until: float = 0.0
    request_count: int = 0


class FreeModelRegistry:
    """Registry of available free-tier models on OpenRouter."""

    # Available free models as of 2026-02
    FREE_MODELS = [
        FreeModel(
            id="deepseek/deepseek-r1-0528:free",
            name="DeepSeek R1",
            best_for=["logician", "analysis", "reasoning"],
            context_length=163840
        ),
        FreeModel(
            id="meta-llama/llama-3.3-8b-instruct:free",
            name="Llama 3.3 8B",
            best_for=["philosopher", "scholar", "general"],
            context_length=131072
        ),
        FreeModel(
            id="mistralai/mistral-7b-instruct:free",
            name="Mistral 7B",
            best_for=["critic", "devil_advocate", "skeptic"],
            context_length=32768
        ),
        FreeModel(
            id="qwen/qwen-2-7b-instruct:free",
            name="Qwen 2 7B",
            best_for=["synthesizer", "strategist", "balanced"],
            context_length=32768
        ),
        FreeModel(
            id="google/gemma-3-1b-it:free",
            name="Gemma 3 1B",
            best_for=["quick_tasks", "lightweight"],
            context_length=8192
        ),
        FreeModel(
            id="google/gemini-2.0-flash-exp:free",
            name="Gemini 2.0 Flash",
            best_for=["visionary", "creative", "multimodal"],
            context_length=1048576
        ),
    ]

    def __init__(self):
        self.models = {m.id: m for m in self.FREE_MODELS}
        self._rotation_order = [m.id for m in self.FREE_MODELS]

    def get_available_models(self) -> List[FreeModel]:
        """Get all currently available models."""
        now = time.time()
        available = []
        for model in self.models.values():
            if model.status == ModelStatus.AVAILABLE:
                available.append(model)
            elif model.status == ModelStatus.COOLING and now >= model.cooldown_until:
                model.status = ModelStatus.AVAILABLE
                model.last_error = None
                available.append(model)
        return available

    def get_model_for_voice(self, voice_type: str) -> Optional[FreeModel]:
        """Get the best available model for a given voice type."""
        available = self.get_available_models()
        for model in available:
            if voice_type in model.best_for:
                return model
        # Fallback to first available
        return available[0] if available else None

    def mark_failed(self, model_id: str, error: str, cooldown_seconds: float = 60.0):
        """Mark a model as failed and set cooldown."""
        if model_id in self.models:
            model = self.models[model_id]
            model.status = ModelStatus.FAILED
            model.last_error = error
            model.cooldown_until = time.time() + cooldown_seconds
            # After cooldown, move to COOLING status
            model.status = ModelStatus.COOLING

    def get_replacement(self, failed_model_id: str, voice_type: str) -> Optional[FreeModel]:
        """Get a replacement model for a failed one."""
        available = self.get_available_models()
        # Exclude the failed model
        candidates = [m for m in available if m.id != failed_model_id]
        # Prefer models good for this voice type
        for model in candidates:
            if voice_type in model.best_for:
                return model
        # Fallback to any available
        return candidates[0] if candidates else None


class OpenRouterClient:
    """HTTP client for OpenRouter API."""

    BASE_URL = "https://openrouter.ai/api/v1"

    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or os.environ.get("OPENROUTER_API_KEY")
        self.registry = FreeModelRegistry()
        self._client = httpx.Client(timeout=120.0)

    @property
    def headers(self) -> Dict[str, str]:
        return {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
            "HTTP-Referer": os.environ.get("SITE_URL", "http://localhost"),
            "X-Title": os.environ.get("SITE_NAME", "THEMIS Council"),
        }

    def chat(
        self,
        model_id: str,
        messages: List[Dict[str, str]],
        temperature: float = 0.7,
        max_tokens: int = 4096,
    ) -> Dict[str, Any]:
        """Send a chat completion request."""
        url = f"{self.BASE_URL}/chat/completions"
        payload = {
            "model": model_id,
            "messages": messages,
            "temperature": temperature,
            "max_tokens": max_tokens,
        }

        response = self._client.post(url, headers=self.headers, json=payload)

        if response.status_code == 429:
            # Rate limited
            error = "Rate limit exceeded"
            self.registry.mark_failed(model_id, error, cooldown_seconds=120.0)
            raise Exception(f"Rate limited on {model_id}")

        if response.status_code != 200:
            error = f"API error {response.status_code}: {response.text[:200]}"
            self.registry.mark_failed(model_id, error)
            raise Exception(error)

        return response.json()

    def chat_with_failover(
        self,
        model_id: str,
        messages: List[Dict[str, str]],
        voice_type: str,
        temperature: float = 0.7,
        max_tokens: int = 4096,
        max_retries: int = 2,
    ) -> tuple[Dict[str, Any], str]:
        """
        Send a chat request with automatic failover.
        Returns (response, actual_model_id_used).
        """
        current_model = model_id
        retries = 0

        while retries <= max_retries:
            try:
                response = self.chat(current_model, messages, temperature, max_tokens)
                return response, current_model
            except Exception as e:
                retries += 1
                if retries > max_retries:
                    raise

                # Get replacement model
                replacement = self.registry.get_replacement(current_model, voice_type)
                if not replacement:
                    raise Exception(f"No replacement model available for {current_model}")

                current_model = replacement.id
                print(f"THEMIS: Model failover {model_id} → {current_model}")

        raise Exception("Max retries exceeded")

    def close(self):
        """Close the HTTP client."""
        self._client.close()
