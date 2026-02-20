"""
THEMIS Memory System - Three layers of memory.

- Episodic: Full records of every council held
- Semantic: Distilled wisdom from experience
- Heartbeat: Periodic self-reflection snapshots
"""

import json
from pathlib import Path
from typing import List, Dict, Any, Optional, TYPE_CHECKING
from datetime import datetime

if TYPE_CHECKING:
    from core.themis import CouncilSession


class ThemisMemory:
    """
    Three-layer memory system for THEMIS.

    Directory structure:
    .themis_memory/
      episodic/        # Full council records
      semantic/        # Distilled wisdom
      heartbeat/       # Self-reflection snapshots
    """

    def __init__(self, memory_dir: Path):
        self.memory_dir = memory_dir
        self.episodic_dir = memory_dir / "episodic"
        self.semantic_dir = memory_dir / "semantic"
        self.heartbeat_dir = memory_dir / "heartbeat"

        # Ensure directories exist
        self.episodic_dir.mkdir(parents=True, exist_ok=True)
        self.semantic_dir.mkdir(parents=True, exist_ok=True)
        self.heartbeat_dir.mkdir(parents=True, exist_ok=True)

    def store_council(self, session: "CouncilSession"):
        """Store a complete council session in episodic memory."""
        filepath = self.episodic_dir / f"{session.council_id}.json"

        data = {
            "council_id": session.council_id,
            "question": session.question,
            "archetype": session.archetype.value,
            "deliberation_style": session.deliberation_style.value,
            "voices": session.voices,
            "model_assignments": session.model_assignments,
            "rounds": [
                {
                    "round_number": r.round_number,
                    "responses": [
                        {
                            "voice": resp["voice"],
                            "model": resp.get("model", "unknown"),
                            "response": resp.get("response", ""),
                            "error": resp.get("error"),
                        }
                        for resp in r.responses
                    ],
                }
                for r in session.rounds
            ],
            "consensus": session.consensus,
            "dissent": session.dissent,
            "started_at": session.started_at,
            "completed_at": session.completed_at,
            "duration_seconds": session.duration_seconds,
        }

        filepath.write_text(json.dumps(data, indent=2))

        # Update index
        self._update_index(session.council_id, session.question, session.archetype.value)

    def _update_index(self, council_id: str, question: str, archetype: str):
        """Update the episodic memory index."""
        index_path = self.episodic_dir / "_index.json"

        if index_path.exists():
            index = json.loads(index_path.read_text())
        else:
            index = {"councils": []}

        index["councils"].append({
            "council_id": council_id,
            "question": question[:200],  # Truncate
            "archetype": archetype,
            "timestamp": datetime.utcnow().isoformat(),
        })

        # Keep last 1000 entries
        index["councils"] = index["councils"][-1000:]

        index_path.write_text(json.dumps(index, indent=2))

    def get_council(self, council_id: str) -> Optional[Dict[str, Any]]:
        """Retrieve a specific council session."""
        filepath = self.episodic_dir / f"{council_id}.json"
        if filepath.exists():
            return json.loads(filepath.read_text())
        return None

    def list_councils(
        self,
        archetype: Optional[str] = None,
        limit: int = 20,
    ) -> List[Dict[str, Any]]:
        """List recent council sessions, optionally filtered by archetype."""
        index_path = self.episodic_dir / "_index.json"
        if not index_path.exists():
            return []

        index = json.loads(index_path.read_text())
        councils = index.get("councils", [])

        if archetype:
            councils = [c for c in councils if c.get("archetype") == archetype]

        return councils[-limit:]

    def store_semantic(self, key: str, wisdom: Dict[str, Any]):
        """Store distilled wisdom in semantic memory."""
        filepath = self.semantic_dir / f"{key}.json"
        wisdom["last_updated"] = datetime.utcnow().isoformat()
        filepath.write_text(json.dumps(wisdom, indent=2))

    def get_semantic(self, key: str) -> Optional[Dict[str, Any]]:
        """Retrieve semantic knowledge."""
        filepath = self.semantic_dir / f"{key}.json"
        if filepath.exists():
            return json.loads(filepath.read_text())
        return None

    def get_all_semantic(self) -> Dict[str, Any]:
        """Get all semantic knowledge."""
        knowledge = {}
        for filepath in self.semantic_dir.glob("*.json"):
            if filepath.name != "_index.json":
                key = filepath.stem
                knowledge[key] = json.loads(filepath.read_text())
        return knowledge

    def store_heartbeat(self, snapshot: Dict[str, Any]):
        """Store a heartbeat snapshot."""
        timestamp = datetime.utcnow().strftime("%Y%m%d_%H%M%S")
        filepath = self.heartbeat_dir / f"beat_{timestamp}.json"
        snapshot["timestamp"] = datetime.utcnow().isoformat()
        filepath.write_text(json.dumps(snapshot, indent=2))

    def get_recent_heartbeats(self, limit: int = 10) -> List[Dict[str, Any]]:
        """Get recent heartbeat snapshots."""
        heartbeats = []
        files = sorted(self.heartbeat_dir.glob("beat_*.json"), reverse=True)

        for filepath in files[:limit]:
            heartbeats.append(json.loads(filepath.read_text()))

        return heartbeats

    def get_statistics(self) -> Dict[str, Any]:
        """Get memory statistics."""
        episodic_count = len(list(self.episodic_dir.glob("*.json"))) - 1  # Exclude index
        semantic_count = len(list(self.semantic_dir.glob("*.json")))
        heartbeat_count = len(list(self.heartbeat_dir.glob("*.json")))

        return {
            "episodic_councils": episodic_count,
            "semantic_knowledge_base": semantic_count,
            "heartbeat_snapshots": heartbeat_count,
        }
