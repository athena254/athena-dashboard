---
name: athena-state
description: Tracks algorithm phases and session state for Athena agents
version: 1.0.0
author: Ishtar
events:
  - command:new
  - command:complete
  - session:end
---

# Athena State Hook

Tracks the algorithm lifecycle for Athena sessions, enabling:

1. **Phase Tracking**: OBSERVE → THINK → PLAN → BUILD → EXECUTE → VERIFY → LEARN
2. **Criteria Tracking**: Success/anti-criteria with status
3. **Agent Spawns**: Subagent tracking for orchestration
4. **Effort Inference**: Automatic SLA detection from criteria count

## State File

Per-session state stored at:
```
~/.openclaw/workspace/memory/state/algorithms/{session-id}.json
```

## Phase Colors (for terminal tabs)

| Phase | Color | Symbol |
|-------|-------|--------|
| OBSERVE | #2563eb (blue) | 👁️ |
| THINK | #7c3aed (purple) | 🧠 |
| PLAN | #0891b2 (cyan) | 📋 |
| BUILD | #059669 (green) | 🔨 |
| EXECUTE | #d97706 (orange) | ⚡ |
| VERIFY | #dc2626 (red) | ✓ |
| LEARN | #4b5563 (gray) | 📚 |

## Usage

Automatically enabled when configured in `~/.openclaw/config.json`:

```json
{
  "hooks": {
    "internal": {
      "entries": [
        { "path": "~/.openclaw/hooks/athena-state" }
      ]
    }
  }
}
```
