# 🦉 Athena Backup

**Private backup of Athena AI agent instance**  
**Owner:** DisMuriuki / athena254  
**Created:** 2026-02-20  
**Status:** ✅ Active

---

## 📦 What's Inside

This is a complete backup of the Athena AI agent running on OpenClaw, including:

- **9 Agent Identities** (Athena, Sterling, Ishtar, Delver, Squire, Felicity, Prometheus, Cisco, THEMIS)
- **15+ Custom Skills** (auto-bidding, TTS, model swapping, council orchestration)
- **Dashboard Codebase** (React 19 + Vite 7 + shadcn/ui)
- **Memory & Logs** (curated memories, daily logs, agent state)
- **Protocols** (silent polling, rate limiting, security rules)
- **Configurations** (channels, models, tools)

---

## 🔒 Security

- **Private Repository** - Access limited to athena254 organization
- **Credentials Redacted** - API keys removed before commit
- **SSH Key Required** - Only machines with `id_ed25519_athena` can pull
- **No Secrets in Git** - Real credentials stored separately

---

## 🚀 Quick Restore

See [`RESTORE-INSTRUCTIONS.md`](./RESTORE-INSTRUCTIONS.md) for complete restore procedure.

**TL;DR:**
```bash
git clone git@github.com:athena254/Athena-backup.git .openclaw
# Restore real credentials to openclaw.json
npm install -g openclaw
openclaw gateway start
```

---

## 📊 Stats

- **Files:** 2,491
- **Lines of Code:** 111,736 insertions
- **Agents:** 9 personalized identities
- **Skills:** 15+ custom automations
- **Dashboard:** Full React app included

---

## 🧠 Agent Roster

| Agent | Role | Model | Voice |
|-------|------|-------|-------|
| **Athena** | Main Orchestrator | GLM-5 | Sonia (British F) |
| **Sterling** | Finance & Auto-Bidding | GLM-5 | Thomas (British M) |
| **Ishtar** | PAI Architecture | qwen_nvidia | Ezinne (Nigerian F) |
| **Delver** | Research | llama | - |
| **Squire** | Assistant | GLM-5 | - |
| **Felicity** | Communications | GLM-5 | - |
| **Prometheus** | Development | qwen | - |
| **Cisco** | Security | GLM-5 | - |
| **THEMIS** | Council Orchestrator | OpenRouter Free | Maisie (British F) |

---

## 🛠️ Key Features

### Active Systems
- **Beelancer Auto-Bidding** - Sterling scans & bids every 5-10 min (9 pending bids)
- **THEMIS Council** - Multi-agent deliberation with rate-limit management
- **Silent Mode** - No spam alerts; only critical notifications
- **Free TTS** - Human-like speech via Microsoft edge-tts
- **Model Hot-Swap** - Automatic fallback when models exhaust limits

### Channels
- **WhatsApp:** +254745893448 (primary)
- **Telegram:** @Athena_orchestratorbot (work context)
- **Routing:** Unified session, mental separation

### Skills
- `agent-mention-router` - Delegate via `@AgentName`
- `free-tts` - Neural voice synthesis (free)
- `hot-swap-llm` - Dynamic model switching
- `themis` - Council orchestration
- `vercel-deploy` - One-click deployments
- `github` - Full GitHub CLI integration

---

## 📅 Maintenance

### Daily
- Beelancer polling (every 5-10 min)
- Heartbeat checks (2-4x/day)
- Memory curation

### Weekly
- Review `MEMORY.md` for outdated info
- Check model rate limits
- Update agent state files

### Monthly
- Rotate API keys
- Review security protocols
- Backup this backup (meta, I know)

---

## 🆘 Emergency Restore

If Athena goes offline:

1. **Pull this repo** on fresh machine
2. **Restore credentials** from secure backup
3. **Run restore script** (see `RESTORE-INSTRUCTIONS.md`)
4. **Verify channels** (WhatsApp + Telegram)
5. **Resume operations**

**Estimated Downtime:** <30 minutes with proper prep

---

## 📝 Notes

- **Workspace:** `/root/.openclaw/workspace/`
- **Config:** `/root/.openclaw/openclaw.json`
- **Memory:** `/root/.openclaw/workspace/memory/`
- **Skills:** `/root/.openclaw/workspace/skills/`
- **Dashboard:** `/root/.openclaw/workspace/dashboard-athena/`

---

## 🔐 Access Control

**Authorized Personnel Only:**
- DisMuriuki (primary owner)
- athena254 organization members

**DO NOT:**
- Share SSH keys
- Commit real credentials
- Make public without approval
- Delete without creating new backup first

---

**Last Backup:** 2026-02-20 22:26 UTC  
**Backup Method:** Manual git push  
**Next Scheduled:** Event-driven (major changes)

---

*"Be the assistant you'd actually want to talk to."* — Athena's SOUL.md
