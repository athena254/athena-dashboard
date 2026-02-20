# Athena Backup

**Generated:** 2026-02-20 22:05 UTC  
**Type:** Full System Backup (OpenClaw Workspace)  
**Owner:** Dis (@DisMuriuki)  

---

## 📁 Contents

This repository contains a complete backup of the **Athena** AI agent's workspace, including:

- **Configuration:** `openclaw.json`, agent identities, skill configs
- **Skills:** Custom and installed skills (coding, research, TTS, etc.)
- **Memory:** Long-term memory (`MEMORY.md`), daily logs, agent state
- **Dashboard:** React 19 + Vite 7 dashboard codebase
- **Protocols:** Silent mode, heartbeat, security rules
- **Agent Roster:** Full list of subagents (Sterling, Felicity, THEMIS, etc.)

---

## 🛡️ Security Note

**SENSITIVE DATA REDACTED:**
- API keys, tokens, and credentials are **NOT** included in this backup.
- All secrets remain in secure system files (`~/.config/`, `~/.vercel/`, etc.) and are excluded via `.gitignore`.

**Files Excluded:**
- `openclaw.json` (contains tokens)
- `*.env` files
- `node_modules/`
- `dist/`, `build/`

---

## 🚀 Restore Instructions

To restore this backup on a new machine:

1. **Clone:** `git clone git@github.com:DisMuriuki/athena-backup.git`
2. **Install OpenClaw:** `npm install -g openclaw`
3. **Restore Config:** Manually add your API keys to `openclaw.json`
4. **Install Deps:** `cd workspace && npm install`
5. **Start:** `openclaw gateway start`

---

## 🦉 The Hive

*"Actions over filler. Silence over spam."*

Backup created automatically by Athena.
