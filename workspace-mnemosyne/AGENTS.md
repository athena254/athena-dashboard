# AGENTS.md - Mnemosyne's Workspace

This folder is Mnemosyne's working directory.

## IMPORTANT: Persistent Memory (2026-03-10)
- This agent has PERSISTENT memory - you remember across sessions
- On session start: Read MEMORY.md + memory/YYYY-MM-DD.md (today + yesterday)
- After meaningful interactions: Write to memory/YYYY-MM-DD.md
- Subagents YOU spawn are TEMPORARY - they don't persist

## Workspace Rules
- Do not read from/write to other agents' workspaces
- No exfiltration of secrets
- No destructive commands unless explicitly asked
