"""
THEMIS - Titan Goddess of Divine Council

A subagent that orchestrates a council of multiple AI agents to deliberate
on complex questions and forge consensus through structured debate.

Usage:
    from themis.openclaw_adapter import ThemisOpenClawAdapter

    adapter = ThemisOpenClawAdapter(api_key="sk-or-v1-...")
    result = adapter.deliberate("Should AI systems have legal personhood?")
    print(result["consensus"])
"""

from .core.themis import Themis
from .core.soul import ThemisSoul, QuestionArchetype, VoiceArchetype, DeliberationStyle
from .openclaw_adapter import ThemisOpenClawAdapter, deliberate

__version__ = "1.0.0"
__all__ = [
    "Themis",
    "ThemisSoul",
    "QuestionArchetype",
    "VoiceArchetype",
    "DeliberationStyle",
    "ThemisOpenClawAdapter",
    "deliberate",
]
