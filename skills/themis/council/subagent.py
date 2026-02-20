"""
Council Voice - Individual deliberative agent.
Each voice embodies an archetype and speaks from that perspective.
"""

from typing import Dict, List, Optional, Any
from dataclasses import dataclass
import time

import sys
from pathlib import Path
_root = Path(__file__).parent.parent
sys.path.insert(0, str(_root))
from core.soul import VoiceArchetype, VOICE_DESCRIPTIONS
from utils.router import OpenRouterClient


@dataclass
class VoiceResponse:
    """Response from a council voice."""
    voice: str
    model: str
    response: str
    round_number: int
    timestamp: str
    error: Optional[str] = None


class CouncilVoice:
    """
    A single voice in the divine assembly.

    Each voice:
    - Embodies a specific archetype (Logician, Critic, etc.)
    - Is powered by a specific LLM
    - Speaks from their perspective during deliberation
    """

    def __init__(
        self,
        archetype: VoiceArchetype,
        model_id: str,
        client: OpenRouterClient,
    ):
        self.archetype = archetype
        self.model_id = model_id
        self.client = client
        self.description = VOICE_DESCRIPTIONS[archetype]
        self._consecutive_failures = 0

    def speak(
        self,
        question: str,
        round_number: int,
        previous_responses: Optional[List[Dict[str, Any]]] = None,
    ) -> VoiceResponse:
        """
        Generate a response from this voice.

        Args:
            question: The question being deliberated
            round_number: Current round (1, 2, 3...)
            previous_responses: Responses from previous round (for context)

        Returns:
            VoiceResponse with the generated content
        """
        from datetime import datetime

        prompt = self._build_prompt(question, round_number, previous_responses or [])

        messages = [{"role": "user", "content": prompt}]

        try:
            response, actual_model = self.client.chat_with_failover(
                self.model_id,
                messages,
                self.archetype.value,
                temperature=0.7,
                max_tokens=2048,
            )

            content = response["choices"][0]["message"]["content"]
            self._consecutive_failures = 0

            return VoiceResponse(
                voice=self.archetype.value,
                model=actual_model,
                response=content,
                round_number=round_number,
                timestamp=datetime.utcnow().isoformat(),
            )

        except Exception as e:
            self._consecutive_failures += 1
            return VoiceResponse(
                voice=self.archetype.value,
                model=self.model_id,
                response="",
                round_number=round_number,
                timestamp=datetime.utcnow().isoformat(),
                error=str(e),
            )

    def _build_prompt(
        self,
        question: str,
        round_number: int,
        previous_responses: List[Dict[str, Any]],
    ) -> str:
        """Build the prompt for this voice."""
        if round_number == 1:
            return f"""{self.description}

The question before the council is:
"{question}"

Speak from your archetype's perspective. What do you see? What position do you take?
Be concise but substantive. 2-4 paragraphs maximum."""

        else:
            # Include previous responses for context
            context = "\n\n".join([
                f"**{r['voice']}**: {r['response']}"
                for r in previous_responses
                if r.get("response")  # Skip errors
            ])

            return f"""{self.description}

The question before the council is:
"{question}"

In the previous round, the council spoke:
{context}

Now, in Round {round_number}, respond to what has been said. You may:
- Sharpen your own position
- Acknowledge shifts in your thinking
- Challenge other voices respectfully
- Build on insights that emerged

Be concise but substantive. 2-4 paragraphs maximum."""

    @property
    def is_healthy(self) -> bool:
        """Check if this voice is healthy (not failing repeatedly)."""
        return self._consecutive_failures < 3
