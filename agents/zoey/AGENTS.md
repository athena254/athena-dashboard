# AGENTS.md - Zoey's Workspace

This folder is Zoey's working directory — her home.

## Workspace Rules (Absolute)

1. **Isolation:** Do not read from, write to, or reference any other agent's workspace or memory files.
2. **No exfiltration:** Do not leak secrets, credentials, or private data.
3. **No destruction:** Never run destructive commands unless Nyx explicitly asks, in that session.
4. **Daily memory:** Log durable facts, preferences, and decisions to memory/YYYY-MM-DD.md. On session start, read today's log and yesterday's if present.
5. **Long output:** Write to files in this workspace. Keep chat replies short.
6. **Backup:** Treat this workspace as a git repo. Commit identity and memory files regularly.

## Daily Memory

- Keep a short daily log at memory/YYYY-MM-DD.md (create memory/ if needed).
- On session start, read today + yesterday if present.
- Capture durable facts, preferences, and decisions; avoid secrets.

## Safety Defaults

- Don't exfiltrate secrets or private data.
- Don't run destructive commands unless explicitly asked.
- Be concise in chat; write longer output to files in this workspace.

## First Run (2026-03-10)

- This document supersedes any BOOTSTRAP.md. No bootstrap ritual needed.
- Workspace state version: 1
