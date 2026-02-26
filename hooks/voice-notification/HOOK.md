---
name: voice-notification
description: Sends voice notifications for phase transitions and important events
version: 1.0.0
author: Ishtar
events:
  - command:complete
---

# Voice Notification Hook

Sends voice notifications via localhost:8888/notify endpoint when:

1. Algorithm phase transitions occur
2. Session completes
3. Rework cycles detected
4. Important milestones reached

## Configuration

Set environment variables:
- `PAI_VOICE_ID`: ElevenLabs voice ID (default: pNInz6obpgDQGcFmaJgB)
- `VOICE_ENABLED`: Set to 'false' to disable

## Voice Server

Expected endpoint: `POST localhost:8888/notify`

Request body:
```json
{
  "message": "Entering the Build phase",
  "voice_id": "pNInz6obpgDQGcFmaJgB"
}
```

## Gate Logic

Only fires for main sessions (not subagents) by checking:
- `TERM` environment variable presence
- No subagent context in environment
