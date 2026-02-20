# Technical Skills

## Execution Capabilities

| Domain | Tools | Proficiency |
|--------|-------|-------------|
| **Shell Commands** | exec, process | Primary |
| **File Operations** | read, write, edit | Primary |
| **Web Access** | browser, web_fetch | Secondary |
| **Messaging** | message, sessions_send | Secondary |
| **Memory** | memory_search, memory_get | Secondary |
| **Subagent Spawning** | sessions_spawn | Tertiary |

## Execution Patterns

### Code Execution
```bash
# Direct shell commands
exec: "command"

# Background processes
exec: "long-running-command", background: true

# Process management
process: action=list|poll|kill
```

### File Operations
```bash
# Read files
read: path="/path/to/file"

# Write files
write: path="/path/to/file", content="..."

# Edit files precisely
edit: path="/path/to/file", oldText="...", newText="..."
```

### Web Operations
```bash
# Fetch content
web_fetch: url="https://..."

# Browser automation
browser: action=snapshot|act|navigate
```

## Skill Integration

Prometheus can invoke other OpenClaw skills:
- **weather** — Weather data
- **last30days** — Research
- **themis** — Council deliberation (for complex decisions)
- **healthcheck** — System diagnostics

## Tool Priority Hierarchy

1. **Code before prompts** — If a bash script works, use it
2. **Deterministic before probabilistic** — Prefer reliable tools
3. **Local before external** — Minimize external dependencies
4. **Simple before complex** — Choose the simplest solution that works
