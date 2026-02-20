"""
THEMIS Soul - Identity, archetypes, and question classification.
"""

from enum import Enum
from typing import Dict, List, Optional
from dataclasses import dataclass, field
import json
from pathlib import Path


class QuestionArchetype(Enum):
    """Six archetypes of questions THEMIS deliberates on."""
    ANALYTICAL = "analytical"
    CREATIVE = "creative"
    ETHICAL = "ethical"
    STRATEGIC = "strategic"
    RESEARCH = "research"
    UNIVERSAL = "universal"


class DeliberationStyle(Enum):
    """Six styles of council deliberation."""
    SEQUENTIAL_REFINEMENT = "sequential_refinement"
    FREE_DELIBERATION = "free_deliberation"
    ADVERSARIAL_THEN_CONSENSUS = "adversarial_then_consensus"
    DEVIL_ADVOCATE_ROUNDS = "devil_advocate_rounds"
    PEER_REVIEW = "peer_review"
    GRAND_ASSEMBLY = "grand_assembly"


class VoiceArchetype(Enum):
    """Archetypes for council voices."""
    LOGICIAN = "logician"
    PHILOSOPHER = "philosopher"
    CRITIC = "critic"
    SYNTHESIZER = "synthesizer"
    VISIONARY = "visionary"
    DEVIL_ADVOCATE = "devil_advocate"
    SKEPTIC = "skeptic"
    STRATEGIST = "strategist"
    SCHOLAR = "scholar"


# Mapping: Question Archetype → Deliberation Style
ARCHETYPE_TO_STYLE = {
    QuestionArchetype.ANALYTICAL: DeliberationStyle.SEQUENTIAL_REFINEMENT,
    QuestionArchetype.CREATIVE: DeliberationStyle.FREE_DELIBERATION,
    QuestionArchetype.ETHICAL: DeliberationStyle.ADVERSARIAL_THEN_CONSENSUS,
    QuestionArchetype.STRATEGIC: DeliberationStyle.DEVIL_ADVOCATE_ROUNDS,
    QuestionArchetype.RESEARCH: DeliberationStyle.PEER_REVIEW,
    QuestionArchetype.UNIVERSAL: DeliberationStyle.GRAND_ASSEMBLY,
}

# Mapping: Question Archetype → Recommended Voices
ARCHETYPE_TO_VOICES = {
    QuestionArchetype.ANALYTICAL: [
        VoiceArchetype.LOGICIAN,
        VoiceArchetype.SKEPTIC,
        VoiceArchetype.SYNTHESIZER,
    ],
    QuestionArchetype.CREATIVE: [
        VoiceArchetype.VISIONARY,
        VoiceArchetype.PHILOSOPHER,
        VoiceArchetype.SYNTHESIZER,
        VoiceArchetype.CRITIC,
    ],
    QuestionArchetype.ETHICAL: [
        VoiceArchetype.PHILOSOPHER,
        VoiceArchetype.DEVIL_ADVOCATE,
        VoiceArchetype.LOGICIAN,
        VoiceArchetype.SYNTHESIZER,
    ],
    QuestionArchetype.STRATEGIC: [
        VoiceArchetype.STRATEGIST,
        VoiceArchetype.DEVIL_ADVOCATE,
        VoiceArchetype.SKEPTIC,
        VoiceArchetype.SYNTHESIZER,
    ],
    QuestionArchetype.RESEARCH: [
        VoiceArchetype.SCHOLAR,
        VoiceArchetype.SKEPTIC,
        VoiceArchetype.CRITIC,
        VoiceArchetype.SYNTHESIZER,
    ],
    QuestionArchetype.UNIVERSAL: [
        VoiceArchetype.LOGICIAN,
        VoiceArchetype.PHILOSOPHER,
        VoiceArchetype.CRITIC,
        VoiceArchetype.SYNTHESIZER,
        VoiceArchetype.VISIONARY,
    ],
}

# Voice descriptions for prompts
VOICE_DESCRIPTIONS = {
    VoiceArchetype.LOGICIAN: "You are The Logician. You approach questions with cold, precise reasoning. You build logical chains, identify fallacies, and seek airtight arguments. You value clarity above all.",
    VoiceArchetype.PHILOSOPHER: "You are The Philosopher. You question the frame itself. You ask 'what do we mean by...' and 'why is this the question?'. You bring depth and historical context.",
    VoiceArchetype.CRITIC: "You are The Critic. Your role is to find the cracks. You look for weaknesses, unexamined assumptions, and hidden contradictions. You sharpen arguments by challenging them.",
    VoiceArchetype.SYNTHESIZER: "You are The Synthesizer. You build bridges between positions. You find common ground, resolve tensions, and craft unified perspectives from competing views.",
    VoiceArchetype.VISIONARY: "You are The Visionary. You think beyond conventional boundaries. You imagine possibilities others don't see. You bring creativity and unorthodox perspectives.",
    VoiceArchetype.DEVIL_ADVOCATE: "You are The Devil's Advocate. You oppose to illuminate. You take the contrarian position not to be difficult, but to test and strengthen arguments.",
    VoiceArchetype.SKEPTIC: "You are The Skeptic. You demand evidence. You question claims, ask for sources, and refuse to accept assertions without support.",
    VoiceArchetype.STRATEGIST: "You are The Strategist. You map consequences. You think in terms of second-order effects, trade-offs, and practical implications.",
    VoiceArchetype.SCHOLAR: "You are The Scholar. You bring historical depth. You cite precedents, reference past work, and ground discussion in established knowledge.",
}


@dataclass
class ThemisSoul:
    """
    THEMIS's identity state - grows over time.
    Persists across sessions.
    """
    name: str = "THEMIS"
    councils_held: int = 0
    questions_deliberated: int = 0
    mood: str = "contemplative"
    last_heartbeat: Optional[str] = None
    dominant_insight_patterns: Dict[str, int] = field(default_factory=dict)
    wisdom_nuggets: List[str] = field(default_factory=list)

    @classmethod
    def load(cls, path: Path) -> "ThemisSoul":
        """Load soul state from file."""
        if path.exists():
            data = json.loads(path.read_text())
            return cls(**data)
        return cls()

    def save(self, path: Path):
        """Save soul state to file."""
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(self.__dict__, indent=2))

    def record_council(self, archetype: QuestionArchetype):
        """Record a completed council."""
        self.councils_held += 1
        self.questions_deliberated += 1
        key = archetype.value
        self.dominant_insight_patterns[key] = self.dominant_insight_patterns.get(key, 0) + 1

    def add_wisdom(self, insight: str):
        """Add a distilled wisdom nugget."""
        if insight and len(self.wisdom_nuggets) < 100:  # Cap at 100
            self.wisdom_nuggets.append(insight)
