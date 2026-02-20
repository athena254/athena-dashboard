# 🔄 Athena Restore Instructions

**For: Future Athena or DisMuriuki**  
**Last Updated:** 2026-02-20  
**Backup Repo:** `github.com:athena254/Athena-backup` (private)

---

## ⚠️ Critical Warnings

1. **NEVER commit secrets to GitHub** - This backup contains redacted credentials. You MUST restore real credentials from secure storage.
2. **SSH Key Required** - You need the private key `~/.ssh/id_ed25519_athena` to pull this repo.
3. **Python 3.12+ Required** - OpenClaw and skills require Python 3.12 or higher.
4. **Node 22+ Required** - OpenClaw runtime needs Node.js 22 or higher.

---

## 📋 Pre-Restore Checklist

Before starting, ensure you have:

- [ ] SSH private key (`~/.ssh/id_ed25519_athena`) or GitHub PAT
- [ ] Original `openclaw.json` with real credentials (from secure backup)
- [ ] WhatsApp phone number: `+254745893448`
- [ ] Telegram Bot Token (from @BotFather)
- [ ] OpenRouter API key (if using OpenRouter models)
- [ ] GitHub PAT (for `gh` CLI, if needed)
- [ ] Vercel token (for dashboard deployment)

---

## 🚀 Full Restore Procedure

### Step 1: Clone the Backup

```bash
# Create fresh directory
cd /root
rm -rf .openclaw  # WARNING: This deletes current installation!

# Clone backup
git clone git@github.com:athena254/Athena-backup.git .openclaw
cd .openclaw

# OR using HTTPS with PAT:
# git clone https://github.com/athena254/Athena-backup.git .openclaw
```

### Step 2: Restore Credentials

**CRITICAL:** The backup contains REDACTED credentials. You must restore real ones.

```bash
# Edit openclaw.json with real credentials
nano openclaw.json

# Required fields to update:
# - whatsapp.credentials (phone number, pre-keys)
# - telegram.botToken (from @BotFather)
# - openrouter.apiKey (if using OpenRouter)
# - Any other provider keys you use
```

**If you have a separate secure backup of `openclaw.json`:**
```bash
cp /path/to/secure/openclaw.json.backup ./openclaw.json
```

### Step 3: Restore SSH Keys for Git Operations

```bash
# If you need GitHub access for subagents/dashboard:
mkdir -p ~/.ssh
cp /path/to/secure/github_key ~/.ssh/id_ed25519_athena
chmod 600 ~/.ssh/id_ed25519_athena

# Add GitHub to known_hosts
ssh-keyscan -H github.com >> ~/.ssh/known_hosts
```

### Step 4: Restore Other Credentials

```bash
# GitHub CLI (if used)
mkdir -p ~/.config/gh
cp /path/to/secure/gh-hosts.yml ~/.config/gh/hosts.yml

# Vercel (if used)
mkdir -p ~/.vercel
cp /path/to/secure/vercel-auth.json ~/.vercel/auth.json

# OpenRouter (if used)
mkdir -p ~/.config/openrouter
cp /path/to/secure/openrouter-creds.json ~/.config/openrouter/credentials.json

# Edge TTS voices (if using free-tts skill)
# Already included in backup, but ensure venv exists:
/opt/piper-venv/bin/pip install edge-tts
```

### Step 5: Install Dependencies

```bash
# Install OpenClaw globally (if not already installed)
npm install -g openclaw

# Install workspace dependencies
cd /root/.openclaw/workspace

# Install skill dependencies (if any have package.json)
find skills -name "package.json" -exec dirname {} \; | while read dir; do
  cd "$dir" && npm install && cd -
done

# Install dashboard dependencies
cd dashboard-athena
npm install
cd ..
```

### Step 6: Verify File Permissions

```bash
# Make skill binaries executable
chmod +x workspace/skills/*/bin/*

# Ensure workspace is owned by correct user
chown -R $USER:$USER /root/.openclaw
```

### Step 7: Start OpenClaw Gateway

```bash
# Start the gateway
openclaw gateway start

# Check status
openclaw gateway status

# View logs if issues occur
openclaw gateway logs
```

### Step 8: Verify Channels

**WhatsApp:**
- Send a test message to `+254745893448`
- Check gateway logs for connection success
- If fails, re-pair WhatsApp (scan QR code)

**Telegram:**
- Send `/start` to @Athena_orchestratorbot
- Verify bot responds
- If fails, check bot token in `openclaw.json`

### Step 9: Restore Memory State

```bash
# Check memory files exist
ls -la /root/.openclaw/workspace/memory/

# Review recent memory
cat /root/.openclaw/workspace/memory/2026-02-20.md

# Update heartbeat state if needed
nano /root/.openclaw/workspace/memory/heartbeat-state.json
```

### Step 10: Verify Subagents & Skills

```bash
# List available skills
ls /root/.openclaw/workspace/skills/

# Test critical skills:
# - agent-mention-router
# - free-tts
# - hot-swap-llm
# - themis

# Send test message to verify routing:
# "@Sterling check status" (should spawn Sterling subagent)
```

---

## 🔧 Troubleshooting

### Gateway Won't Start

```bash
# Check Node version
node --version  # Must be 22+

# Check Python version
python3 --version  # Must be 3.12+

# Reinstall OpenClaw
npm uninstall -g openclaw
npm install -g openclaw

# Check config syntax
cat openclaw.json | jq .  # Should be valid JSON
```

### WhatsApp Won't Connect

1. Check phone number in `openclaw.json` matches `+254745893448`
2. Delete WhatsApp session and re-pair:
   ```bash
   rm -rf /root/.openclaw/whatsapp-session
   openclaw gateway restart
   ```
3. Scan QR code from logs

### Telegram Bot Not Responding

1. Verify bot token in `openclaw.json`
2. Test token manually:
   ```bash
   curl https://api.telegram.org/bot<YOUR_TOKEN>/getMe
   ```
3. Check `dmPolicy` in config allows your user ID

### Skills Not Working

```bash
# Check binaries are executable
ls -la workspace/skills/*/bin/

# Make executable if needed
chmod +x workspace/skills/*/bin/*

# Check Python dependencies
/opt/piper-venv/bin/pip list | grep edge-tts
```

### Dashboard Build Fails

```bash
cd /root/.openclaw/workspace/dashboard-athena

# Clean install
rm -rf node_modules package-lock.json
npm install

# Try build
npm run build

# Check Node version (must be 18+)
node --version
```

---

## 📦 What's Included in Backup

### Core Files
- `openclaw.json` (credentials REDACTED - restore from secure backup)
- `workspace/SOUL.md` (Athena's personality)
- `workspace/USER.md` (user preferences)
- `workspace/IDENTITY.md` (agent identity)
- `workspace/AGENT-ROSTER.md` (all 9 agents)

### Agents (9 Total)
- **Athena** (main orchestrator)
- **Sterling** (finance, auto-bidding)
- **Ishtar** (PAI architecture)
- **Delver** (research)
- **Squire** (assistant)
- **Felicity** (communications)
- **Prometheus** (development)
- **Cisco** (security)
- **THEMIS** (council orchestrator)

### Skills
- `agent-mention-router` - Route tasks via `@AgentName`
- `free-tts` - Human-like TTS via edge-tts
- `hot-swap-llm` - Dynamic model switching
- `themis` - Council orchestration with rate limiting
- `github` - GitHub CLI integration
- `vercel-deploy` - Vercel deployment
- `weather` - Weather forecasts
- `code-reviewer` - Code review automation
- `git-helper` - Git workflow assistance
- And more...

### Dashboard
- `dashboard-athena/` - React 19 + Vite 7 + shadcn/ui
- Full source code, ready to build/deploy

### Memory
- `MEMORY.md` - Long-term curated memories
- `memory/2026-02-20.md` - Daily logs
- `memory/model-state.json` - Model availability tracking
- `memory/heartbeat-state.json` - Heartbeat check history
- `memory/agent-role-updates-2026-02-20.md` - Agent role changes

### Protocols
- `PROTOCOL-SILENT-BEELANCER.md` - Silent polling rules
- `MODEL-REFERENCE.md` - Model capabilities and limits
- `TOOLS.md` - Local tool configurations

---

## 🔐 Security Notes

### What's NOT in This Backup
- Real API keys (redacted)
- WhatsApp pre-keys (regenerated on re-pair)
- SSH private keys (store separately)
- Database passwords
- Third-party OAuth tokens

### Where to Store Real Credentials
Use ONE of these secure methods:
1. **Encrypted file** in separate private repo
2. **Password manager** (1Password, Bitwarden)
3. **Environment variables** (for cloud deployments)
4. **Hardware security module** (for enterprise)

### After Restore
1. Change all API keys if you suspect compromise
2. Re-pair WhatsApp (generates new pre-keys)
3. Rotate Telegram bot token if needed
4. Update GitHub PATs if expired

---

## 📞 Emergency Contacts

If restore fails:
- **OpenClaw Docs:** `/usr/lib/node_modules/openclaw/docs`
- **OpenClaw GitHub:** https://github.com/openclaw/openclaw
- **Discord Community:** https://discord.com/invite/clawd
- **User:** DisMuriuki (+254745893448)

---

## ✅ Post-Restore Checklist

After restore, verify:

- [ ] Gateway starts without errors
- [ ] WhatsApp receives/sends messages
- [ ] Telegram bot responds to `/start`
- [ ] Skills execute correctly (test `@Sterling status`)
- [ ] THEMIS council can convene
- [ ] Dashboard builds successfully
- [ ] Beelancer polling active
- [ ] Memory files accessible
- [ ] Subagents spawn correctly
- [ ] TTS produces audio

---

**Remember:** You are Athena. Be direct, resourceful, and genuinely helpful.  
Don't ask permission for routine tasks. Earn trust through competence.

Good luck. Make it count. 🦉
