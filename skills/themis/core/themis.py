"""
THEMIS - Main orchestrator class.
Convenes councils, manages deliberation, forges consensus.
"""

from typing import Dict, List, Optional, Any
from dataclasses import dataclass, field
import json
import uuid
from datetime import datetime
from pathlib import Path

from .soul import (
    ThemisSoul,
    QuestionArchetype,
    DeliberationStyle,
    VoiceArchetype,
    ARCHETYPE_TO_STYLE,
    ARCHETYPE_TO_VOICES,
    VOICE_DESCRIPTIONS,
)

# Import from sibling packages (themis root level)
import sys
from pathlib import Path
_root = Path(__file__).parent.parent
sys.path.insert(0, str(_root))

from utils.router import OpenRouterClient
from memory.memory import ThemisMemory
from council.subagent import CouncilVoice


@dataclass
class CouncilRound:
    """A single round of council deliberation."""
    round_number: int
    responses: List[Dict[str, Any]] = field(default_factory=list)


@dataclass
class CouncilSession:
    """A complete council session."""
    council_id: str
    question: str
    archetype: QuestionArchetype
    deliberation_style: DeliberationStyle
    voices: List[str]
    model_assignments: Dict[str, str]  # voice -> model_id
    rounds: List[CouncilRound] = field(default_factory=list)
    consensus: Optional[str] = None
    dissent: List[str] = field(default_factory=list)
    started_at: str = field(default_factory=lambda: datetime.utcnow().isoformat())
    completed_at: Optional[str] = None
    duration_seconds: float = 0.0


class Themis:
    """
    THEMIS - Titan Goddess of Divine Council.

    Orchestrates multi-model deliberation on complex questions.
    """

    # Keywords for archetype classification
    ARCHETYPE_KEYWORDS = {
        QuestionArchetype.ANALYTICAL: [
            "analyze", "calculate", "logic", "prove", "reason", "math",
            "code", "algorithm", "debug", "technical", "precise"
        ],
        QuestionArchetype.CREATIVE: [
            "create", "write", "design", "imagine", "brainstorm", "story",
            "poem", "art", "creative", "invent", "novel"
        ],
        QuestionArchetype.ETHICAL: [
            "should", "moral", "ethical", "right", "wrong", "dilemma",
            "justice", "fair", "responsibility", "obligation", "values"
        ],
        QuestionArchetype.STRATEGIC: [
            "strategy", "plan", "decision", "choose", "trade-off", "option",
            "consequence", "outcome", "best approach", "how to", "should I"
        ],
        QuestionArchetype.RESEARCH: [
            "explain", "research", "what is", "how does", "why does",
            "history", "background", "overview", "understand", "learn"
        ],
    }

    def __init__(
        self,
        openrouter_api_key: Optional[str] = None,
        memory_dir: Optional[Path] = None,
        soul_path: Optional[Path] = None,
    ):
        self.client = OpenRouterClient(api_key=openrouter_api_key)
        self.memory_dir = memory_dir or Path(".themis_memory")
        self.soul_path = soul_path or Path(".themis_soul.json")

        # Initialize memory and soul
        self.memory = ThemisMemory(self.memory_dir)
        self.soul = ThemisSoul.load(self.soul_path)

    def classify_question(self, question: str) -> QuestionArchetype:
        """Classify a question into an archetype."""
        question_lower = question.lower()

        # Score each archetype
        scores = {}
        for archetype, keywords in self.ARCHETYPE_KEYWORDS.items():
            score = sum(1 for kw in keywords if kw in question_lower)
            scores[archetype] = score

        # Get max score
        max_score = max(scores.values())
        if max_score == 0:
            return QuestionArchetype.UNIVERSAL

        # Return archetype with highest score
        for archetype, score in scores.items():
            if score == max_score:
                return archetype

        return QuestionArchetype.UNIVERSAL

    def assemble_council(
        self,
        archetype: QuestionArchetype,
        min_voices: int = 3,
        max_voices: int = 5,
    ) -> List[VoiceArchetype]:
        """Assemble the appropriate council for a question archetype."""
        recommended = ARCHETYPE_TO_VOICES[archetype]

        # Adjust size
        if len(recommended) < min_voices:
            # Add more voices from universal set
            all_voices = list(VoiceArchetype)
            for v in all_voices:
                if v not in recommended:
                    recommended.append(v)
                    if len(recommended) >= min_voices:
                        break

        if len(recommended) > max_voices:
            recommended = recommended[:max_voices]

        return recommended

    def assign_models_to_voices(
        self,
        voices: List[VoiceArchetype],
    ) -> Dict[str, str]:
        """Assign available models to council voices."""
        assignments = {}
        used_models = set()

        for voice in voices:
            model = self.client.registry.get_model_for_voice(voice.value)
            if model and model.id not in used_models:
                assignments[voice.value] = model.id
                used_models.add(model.id)
            else:
                # Fallback to any available
                available = self.client.registry.get_available_models()
                for m in available:
                    if m.id not in used_models:
                        assignments[voice.value] = m.id
                        used_models.add(m.id)
                        break

        return assignments

    def generate_voice_prompt(
        self,
        voice: VoiceArchetype,
        question: str,
        round_num: int,
        previous_responses: List[Dict[str, Any]],
    ) -> str:
        """Generate the prompt for a voice in a given round."""
        base = VOICE_DESCRIPTIONS[voice]

        if round_num == 1:
            return f"""{base}

The question before the council is:
"{question}"

Speak from your archetype's perspective. What do you see? What position do you take?
Be concise but substantive. 2-4 paragraphs maximum."""

        else:
            # Include previous responses
            context = "\n\n".join([
                f"{r['voice']}: {r['response']}"
                for r in previous_responses
            ])

            return f"""{base}

The question before the council is:
"{question}"

In Round {round_num - 1}, the council spoke:
{context}

Now, in Round {round_num}, respond to what has been said. Sharpen your position, acknowledge shifts, or challenge others.
Be concise but substantive. 2-4 paragraphs maximum."""

    def generate_synthesis_prompt(
        self,
        question: str,
        all_rounds: List[CouncilRound],
    ) -> str:
        """Generate the prompt for final synthesis."""
        all_responses = []
        for r in all_rounds:
            for resp in r.responses:
                if 'response' in resp:
                    all_responses.append(f"{resp['voice']}: {resp['response']}")
                elif 'error' in resp:
                    all_responses.append(f"{resp['voice']}: [Model failed: {resp['error'][:100]}]")

        context = "\n\n".join(all_responses)

        return f"""You are THEMIS, the Titan goddess of divine law. You have convened a council to deliberate on this question:

"{question}"

The council has spoken:
{context}

Now, forge consensus. Do not summarize. Do not average. Synthesize a unified judgment that honors the valid points while resolving tensions.

Additionally, note any minority positions that deserve recording as dissent.

Format your response as:
CONSENSUS: [your forged judgment]
DISSENT: [any minority positions, or "None" if full consensus]"""

    async def deliberate(
        self,
        question: str,
        archetype: Optional[QuestionArchetype] = None,
        min_voices: int = 3,
        max_voices: int = 5,
        min_rounds: int = 2,
        max_rounds: int = 3,
    ) -> CouncilSession:
        """
        Convene a council and deliberate on a question.
        """
        import time
        start_time = time.time()

        # Classify if not provided
        if archetype is None:
            archetype = self.classify_question(question)

        deliberation_style = ARCHETYPE_TO_STYLE[archetype]

        # Assemble council
        voices = self.assemble_council(archetype, min_voices, max_voices)
        model_assignments = self.assign_models_to_voices(voices)

        # Create session
        session = CouncilSession(
            council_id=f"council_{uuid.uuid4().hex[:8]}",
            question=question,
            archetype=archetype,
            deliberation_style=deliberation_style,
            voices=[v.value for v in voices],
            model_assignments=model_assignments,
        )

        # Run deliberation rounds
        for round_num in range(1, max_rounds + 1):
            round_obj = CouncilRound(round_number=round_num)

            # Get previous round responses for context
            previous_responses = []
            if session.rounds:
                previous_responses = session.rounds[-1].responses

            # Each voice speaks
            for voice in voices:
                model_id = model_assignments.get(voice.value)
                if not model_id:
                    continue

                prompt = self.generate_voice_prompt(
                    voice, question, round_num, previous_responses
                )

                messages = [{"role": "user", "content": prompt}]

                try:
                    response, actual_model = self.client.chat_with_failover(
                        model_id, messages, voice.value
                    )
                    content = response["choices"][0]["message"]["content"]

                    round_obj.responses.append({
                        "voice": voice.value,
                        "model": actual_model,
                        "response": content,
                    })

                except Exception as e:
                    round_obj.responses.append({
                        "voice": voice.value,
                        "model": model_id,
                        "error": str(e),
                    })

            session.rounds.append(round_obj)

            # Check if we've done minimum rounds
            if round_num >= min_rounds:
                # Could add early stopping logic here
                pass

        # Synthesize
        synthesis_prompt = self.generate_synthesis_prompt(question, session.rounds)
        synthesis_messages = [{"role": "user", "content": synthesis_prompt}]

        # Use first available model for synthesis
        available = self.client.registry.get_available_models()
        if available:
            synth_model = available[0].id
            try:
                synth_response, _ = self.client.chat_with_failover(
                    synth_model, synthesis_messages, "synthesizer"
                )
                content = synth_response["choices"][0]["message"]["content"]

                # Parse consensus and dissent
                if "CONSENSUS:" in content:
                    parts = content.split("CONSENSUS:")[1]
                    if "DISSENT:" in parts:
                        consensus_part, dissent_part = parts.split("DISSENT:")
                        session.consensus = consensus_part.strip()
                        dissent_text = dissent_part.strip()
                        if dissent_text.lower() != "none":
                            session.dissent = [dissent_text]
                    else:
                        session.consensus = parts.strip()

            except Exception as e:
                session.consensus = f"Synthesis failed: {e}"

        # Complete session
        session.completed_at = datetime.utcnow().isoformat()
        session.duration_seconds = time.time() - start_time

        # Update soul and memory
        self.soul.record_council(archetype)
        self.soul.save(self.soul_path)
        self.memory.store_council(session)

        return session

    def close(self):
        """Clean up resources."""
        self.client.close()
