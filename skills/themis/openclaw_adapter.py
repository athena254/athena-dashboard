"""
OpenClaw Adapter - Integrates THEMIS with OpenClaw framework.
"""

import os
import json
from pathlib import Path
from typing import Optional, Dict, Any

from core.themis import Themis, CouncilSession
from core.soul import QuestionArchetype


class ThemisOpenClawAdapter:
    """
    Adapter for running THEMIS as an OpenClaw subagent.

    Usage:
        adapter = ThemisOpenClawAdapter(api_key="...")
        result = adapter.deliberate("Should AI have legal personhood?")
    """

    def __init__(
        self,
        openrouter_api_key: Optional[str] = None,
        workspace_dir: Optional[Path] = None,
    ):
        self.workspace_dir = workspace_dir or Path("/root/.openclaw/workspace")
        self.themis_dir = self.workspace_dir / ".themis_memory"
        self.soul_path = self.workspace_dir / ".themis_soul.json"

        # Get API key from parameter, env, or config
        api_key = (
            openrouter_api_key
            or os.environ.get("OPENROUTER_API_KEY")
            or self._load_api_key_from_config()
        )

        if not api_key:
            raise ValueError(
                "OpenRouter API key required. Set OPENROUTER_API_KEY env var or pass to constructor."
            )

        self.themis = Themis(
            openrouter_api_key=api_key,
            memory_dir=self.themis_dir,
            soul_path=self.soul_path,
        )

    def _load_api_key_from_config(self) -> Optional[str]:
        """Try to load API key from OpenClaw config."""
        config_path = Path("/root/.openclaw/config/openclaw.json")
        if config_path.exists():
            try:
                config = json.loads(config_path.read_text())
                # Look for OpenRouter key in providers
                providers = config.get("providers", {})
                openrouter = providers.get("openrouter", {})
                return openrouter.get("apiKey")
            except Exception:
                pass
        return None

    def deliberate(
        self,
        question: str,
        archetype: Optional[str] = None,
        min_voices: int = 3,
        max_voices: int = 5,
        min_rounds: int = 2,
        max_rounds: int = 3,
    ) -> Dict[str, Any]:
        """
        Convene a council and deliberate on a question.

        This is the main entry point for OpenClaw to invoke THEMIS.

        Args:
            question: The question to deliberate
            archetype: Optional archetype override (analytical/creative/ethical/strategic/research/universal)
            min_voices: Minimum council voices (default 3)
            max_voices: Maximum council voices (default 5)
            min_rounds: Minimum deliberation rounds (default 2)
            max_rounds: Maximum deliberation rounds (default 3)

        Returns:
            Dict with council results including consensus and dissent
        """
        import asyncio

        # Convert archetype string to enum if provided
        archetype_enum = None
        if archetype:
            try:
                archetype_enum = QuestionArchetype(archetype.lower())
            except ValueError:
                pass  # Will auto-detect

        # Run deliberation (async in sync context)
        loop = asyncio.new_event_loop()
        asyncio.set_event_loop(loop)
        try:
            session = loop.run_until_complete(
                self.themis.deliberate(
                    question=question,
                    archetype=archetype_enum,
                    min_voices=min_voices,
                    max_voices=max_voices,
                    min_rounds=min_rounds,
                    max_rounds=max_rounds,
                )
            )
        finally:
            loop.close()

        # Format response for OpenClaw
        return self._format_result(session)

    def _format_result(self, session: CouncilSession) -> Dict[str, Any]:
        """Format council session for OpenClaw response."""
        return {
            "council_id": session.council_id,
            "question": session.question,
            "archetype": session.archetype.value,
            "deliberation_style": session.deliberation_style.value,
            "voices_assembled": session.voices,
            "model_assignments": session.model_assignments,
            "rounds_completed": len(session.rounds),
            "consensus": session.consensus,
            "dissent": session.dissent,
            "duration_seconds": round(session.duration_seconds, 2),
            "round_details": [
                {
                    "round": r.round_number,
                    "responses": [
                        {
                            "voice": resp.get("voice"),
                            "model": resp.get("model", "unknown"),
                            "response": resp.get("response", "")[:500],  # Truncate
                        }
                        for resp in r.responses
                    ],
                }
                for r in session.rounds
            ],
        }

    def get_status(self) -> Dict[str, Any]:
        """Get THEMIS status for OpenClaw."""
        from .core.soul import ThemisSoul

        soul = ThemisSoul.load(self.soul_path)

        return {
            "name": "THEMIS",
            "status": "ready",
            "councils_held": soul.councils_held,
            "mood": soul.mood,
            "last_heartbeat": soul.last_heartbeat,
            "memory_dir": str(self.themis_dir),
            "soul_path": str(self.soul_path),
        }

    def close(self):
        """Clean up resources."""
        self.themis.close()


# Convenience function for direct invocation
def deliberate(
    question: str,
    api_key: Optional[str] = None,
    **kwargs,
) -> Dict[str, Any]:
    """
    Quick invocation of THEMIS deliberation.

    Usage:
        from themis.openclaw_adapter import deliberate
        result = deliberate("What is the meaning of justice?")
    """
    adapter = ThemisOpenClawAdapter(openrouter_api_key=api_key)
    try:
        return adapter.deliberate(question, **kwargs)
    finally:
        adapter.close()
