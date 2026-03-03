# Supermemory MCP Setup Guide

## Quick Setup (5 minutes)

### 1. Get Your API Key

1. Visit **https://app.supermemory.ai**
2. Sign in (Google/GitHub/Discord)
3. Go to **Settings** → **API Keys**
4. Copy your API key (starts with `sm_`)

### 2. Update OpenClaw Config

Edit `~/.openclaw/openclaw.json`:

```bash
nano ~/.openclaw/openclaw.json
```

Find the MCP section and replace the placeholder:

```json
{
  "mcp": {
    "servers": {
      "supermemory": {
        "url": "https://mcp.supermemory.ai/mcp",
        "headers": {
          "Authorization": "Bearer sm_your_api_key_here"  // ← Replace this!
        },
        "enabled": true
      }
    }
  }
}
```

Change `sm_your_api_key_here` to your actual API key.

### 3. Save Credentials (Optional)

For CLI access, also save to:

```bash
mkdir -p ~/.config/supermemory
cat > ~/.config/supermemory/credentials.json << 'EOF'
{
  "api_key": "sm_your_actual_api_key"
}
EOF
```

### 4. Restart OpenClaw

```bash
openclaw gateway restart
```

### 5. Test It

After restart, agents can use Supermemory tools:

- **Save memory:** `mcp__supermemory__memory`
- **Recall memories:** `mcp__supermemory__recall`
- **Get profile:** `mcp__supermemory__whoAmI`

---

## What You Get

### ✅ Persistent Memory
- Remembers user preferences across conversations
- Auto-generates user profiles from saved memories
- Works across different agents and sessions

### ✅ MCP Tools

**memory** — Save or forget information:
```json
{
  "content": "User prefers TypeScript and React",
  "action": "save",
  "containerTag": "user-dismas"
}
```

**recall** — Search memories:
```json
{
  "query": "What are the user's programming preferences?",
  "includeProfile": true,
  "containerTag": "user-dismas"
}
```

**whoAmI** — Get user profile:
```json
{
  "containerTag": "user-dismas"
}
```

---

## Usage Examples

### Agent Saves Conversation Context

After an important conversation, the agent can save:

```
User decided to use QMD for local knowledge search.
Prefers fast BM25 over AI reranking due to CPU-only hardware.
```

### Agent Recalls Before Responding

When you ask "What do you remember about my setup?", the agent searches:

```
- QMD installed for local markdown search
- CPU-only hardware (no GPU)
- Prefers TypeScript and React
- Building Athena AI orchestrator
```

### Auto-Generated Profile

Supermemory builds a profile from saved memories:

```json
{
  "staticFacts": [
    "Prefers TypeScript and React",
    "Uses CPU-only hardware",
    "Building Athena AI orchestrator"
  ],
  "dynamicContext": [
    "Currently monitoring Beelancer bids",
    "3 pending bids on Beelancer"
  ]
}
```

---

## Troubleshooting

### "Invalid API key" error
- Double-check the API key in `~/.openclaw/openclaw.json`
- Make sure there are no extra spaces or quotes
- Restart OpenClaw after changes

### MCP server not responding
- Check internet connection
- Verify URL: `https://mcp.supermemory.ai/mcp`
- Test manually: `curl https://mcp.supermemory.ai/health`

### Memories not saving
- Ensure `containerTag` is specified
- Check API key has write permissions
- Verify content is not empty

---

## Resources

- **Web App:** https://app.supermemory.ai
- **Docs:** https://docs.supermemory.ai
- **Discord:** https://supermemory.link/discord
- **GitHub:** https://github.com/supermemoryai

---

*Ready to give your agents a second brain! 🧠*
