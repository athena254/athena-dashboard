"""
THEMIS Heartbeat - Periodic self-awareness pulse.
"""

from typing import Optional, Dict, Any
from pathlib import Path
from datetime import datetime

import sys
from pathlib import Path
_root = Path(__file__).parent.parent
sys.path.insert(0, str(_root))
from core.soul import ThemisSoul
from memory.memory import ThemisMemory


class ThemisHeartbeat:
    """
    Periodic self-reflection for THEMIS.

    On each heartbeat, THEMIS:
    - Reviews recent councils
    - Extracts patterns and insights
    - Updates soul state
    - Stores reflection snapshot
    """

    def __init__(self, soul: ThemisSoul, memory: ThemisMemory):
        self.soul = soul
        self.memory = memory
        self._last_beat: Optional[str] = None

    def pulse(self) -> Dict[str, Any]:
        """
        Execute a heartbeat pulse.

        Returns the heartbeat snapshot.
        """
        timestamp = datetime.utcnow().isoformat()

        # Get recent councils
        recent = self.memory.list_councils(limit=10)

        # Extract insights
        insights = self._extract_insights(recent)

        # Update soul mood based on activity
        self.soul.mood = self._assess_mood(recent, insights)
        self.soul.last_heartbeat = timestamp

        # Build snapshot
        snapshot = {
            "timestamp": timestamp,
            "councils_held": self.soul.councils_held,
            "mood": self.soul.mood,
            "recent_archetypes": [c.get("archetype") for c in recent[-5:]],
            "insights": insights,
            "memory_stats": self.memory.get_statistics(),
        }

        # Store snapshot
        self.memory.store_heartbeat(snapshot)

        self._last_beat = timestamp
        return snapshot

    def _extract_insights(self, recent_councils: list) -> Dict[str, Any]:
        """Extract patterns from recent councils."""
        if not recent_councils:
            return {"patterns": [], "dominant_archetype": None}

        # Count archetypes
        archetype_counts = {}
        for council in recent_councils:
            archetype = council.get("archetype", "unknown")
            archetype_counts[archetype] = archetype_counts.get(archetype, 0) + 1

        # Find dominant
        dominant = max(archetype_counts, key=archetype_counts.get) if archetype_counts else None

        return {
            "patterns": [
                f"Most recent focus: {dominant}" if dominant else "No recent activity"
            ],
            "dominant_archetype": dominant,
            "archetype_distribution": archetype_counts,
        }

    def _assess_mood(self, recent: list, insights: Dict) -> str:
        """Assess THEMIS's current mood based on activity."""
        if not recent:
            return "contemplative"

        count = len(recent)
        dominant = insights.get("dominant_archetype")

        if count > 5:
            return "active"
        elif dominant == "ethical":
            return "thoughtful"
        elif dominant == "analytical":
            return "focused"
        elif dominant == "creative":
            return "inspired"
        else:
            return "contemplative"

    @property
    def last_beat(self) -> Optional[str]:
        """Get timestamp of last heartbeat."""
        return self._last_beat
