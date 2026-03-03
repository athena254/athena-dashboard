---
name: supermemory
description: Supermemory AI integration for persistent memory across conversations. Use when you need to save, search, or recall user information, preferences, or conversation history.
license: MIT
compatibility: Requires Supermemory API key (get from app.supermemory.ai). Works via HTTP API or MCP server.
metadata:
  author: supermemoryai
  version: "4.0.0"
allowed-tools: Bash(curl), mcp__supermemory__*, web_fetch
---

# Supermemory - AI Second Brain

Persistent memory service for saving and recalling information across conversations.

## Quick Start

**Get API Key:** Visit [app.supermemory.ai](https://app.supermemory.ai) and sign in to get your API key.

**Store credentials:** Save to `~/.config/supermemory/credentials.json`:
```json
{
  "api_key": "sm_your_api_key_here"
}
```

**OpenClaw MCP Config:** Already configured in `~/.openclaw/openclaw.json` - just replace `sm_your_api_key_here` with your actual API key.

## Status

!`curl -s https://mcp.supermemory.ai/health 2>/dev/null || echo "Service status unknown"`

## API Endpoints

### Save Memory
```bash
curl -X POST https://api.supermemory.ai/v3/documents \
  -H "Authorization: Bearer $SUPERMEMORY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "User prefers TypeScript and React",
    "containerTags": ["user-123"]
  }'
```

### Search Memories
```bash
curl -X POST https://api.supermemory.ai/v3/search \
  -H "Authorization: Bearer $SUPERMEMORY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "programming preferences",
    "containerTags": ["user-123"],
    "limit": 10
  }'
```

### Get User Profile
```bash
curl -X GET https://api.supermemory.ai/v4/profile \
  -H "Authorization: Bearer $SUPERMEMORY_API_KEY" \
  -H "x-sm-container-tag: user-123"
```

## MCP Server (Recommended)

Supermemory provides an MCP server at `https://mcp.supermemory.ai/mcp`

### OpenClaw MCP Config

Add to `~/.openclaw/openclaw.json`:
```json
{
  "mcp": {
    "servers": {
      "supermemory": {
        "url": "https://mcp.supermemory.ai/mcp",
        "headers": {
          "Authorization": "Bearer sm_your_api_key_here"
        }
      }
    }
  }
}
```

### MCP Tools

| Tool | Description |
|------|-------------|
| `memory` | Save or forget information |
| `recall` | Search memories + get user profile |
| `whoAmI` | Get current user info |

### MCP Tool Usage

**Save Memory:**
```json
{
  "content": "User prefers dark mode and TypeScript",
  "action": "save",
  "containerTag": "user-123"
}
```

**Recall Memories:**
```json
{
  "query": "What are the user's programming preferences?",
  "includeProfile": true,
  "containerTag": "user-123"
}
```

## Usage Patterns

### Save Conversation Context
```bash
# After important conversations, save key points
curl -X POST https://api.supermemory.ai/v3/documents \
  -H "Authorization: Bearer $SUPERMEMORY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "User is building Athena AI orchestrator with subagents: Felicity (coder), Researcher, Finance, Butler",
    "containerTags": ["athena-project"]
  }'
```

### Search Before Responding
```bash
# Search for relevant context before answering
curl -X POST https://api.supermemory.ai/v3/search \
  -H "Authorization: Bearer $SUPERMEMORY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "agent architecture subagents",
    "containerTags": ["athena-project"],
    "limit": 5
  }'
```

### Get User Profile for Personalization
```bash
# Fetch user profile at conversation start
curl -X GET https://api.supermemory.ai/v4/profile \
  -H "Authorization: Bearer $SUPERMEMORY_API_KEY" \
  -H "x-sm-container-tag: user-123"
```

## Integration with AI SDK

```typescript
import { withSupermemory } from "@supermemory/tools/ai-sdk"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

// Wrap model with memory middleware
const modelWithMemory = withSupermemory(
  openai("gpt-4o"),
  "user-123", // containerTag
  {
    mode: "full",        // "profile" | "query" | "full"
    addMemory: "always", // Auto-save conversations
    verbose: true
  }
)

const result = await generateText({
  model: modelWithMemory,
  messages: [{ role: "user", content: "What do you remember about me?" }]
})
```

## Environment Variables

```bash
SUPERMEMORY_API_KEY=sm_your_api_key_here
SUPERMEMORY_BASE_URL=https://api.supermemory.ai  # optional
```

## Best Practices

1. **Use containerTags** to scope memories by user or project
2. **Save key decisions** after important conversations
3. **Search before answering** personal questions
4. **Get profile at start** of conversations for context
5. **Use MCP server** for easier integration when possible

## Resources

- **Web App:** https://app.supermemory.ai
- **Docs:** https://docs.supermemory.ai
- **MCP Server:** https://mcp.supermemory.ai/mcp
- **Discord:** https://supermemory.link/discord
