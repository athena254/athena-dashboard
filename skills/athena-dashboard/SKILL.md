# Athena Dashboard — Mission Control Interface

**Location:** `/root/.openclaw/workspace/app/`
**Port:** 8080
**Stack:** React + Vite + Tailwind + shadcn/ui (frontend) | FastAPI (backend)

---

## Quick Start

```bash
# Start the dashboard
cd /root/.openclaw/workspace/app
python server/api.py

# Access at
http://localhost:8080
```

---

## Architecture

```
app/
├── src/                    # React frontend
│   ├── App.tsx             # Main component with 7 sections
│   ├── components/ui/      # shadcn/ui components (40+)
│   └── ...
├── server/
│   └── api.py              # FastAPI backend (port 8080)
├── dist/                   # Production build
└── node_modules/           # Dependencies (~300MB)
```

---

## Dashboard Sections (7)

| Section | Purpose | Status |
|---------|---------|--------|
| **Overview** | System stats (CPU, RAM, disk, uptime) | ✅ Working |
| **Agents** | Agent hierarchy + subagent control | ⚠️ Partial |
| **Tasks** | CRUD for tasks | ⚠️ Read-only |
| **Knowledge** | File viewer (MEMORY.md, etc.) | ⚠️ Read-only |
| **API Keys** | Token management | ❌ Not implemented |
| **Logs** | System events | ❌ Not implemented |
| **Chat** | Athena chat interface | ❌ Not connected |

---

## API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/system` | GET | Live system stats |
| `/api/agents` | GET | Agent list/status |
| `/api/tasks` | GET/POST/PUT/DELETE | Task management |
| `/api/tokens` | GET/POST/DELETE | API token CRUD |
| `/api/logs` | GET | Event stream |
| `/api/events` | GET | SSE events |
| `/api/subagents` | POST | Spawn/control subagents |
| `/api/knowledge` | GET | File browser |
| `/api/chat` | POST | Athena chat interface |

---

## Data Sources

- `memory/daily-tracker.json` — Tasks
- `memory/model-state.json` — Model rotation state
- Workspace markdown files — MEMORY.md, AGENTS.md, TOOLS.md

---

## Known Issues

1. **Navigation buttons don't work** — Need to wire up section switching
2. **Chat not connected** — Needs integration with Athena's session
3. **Gateway auth error** — "device token mismatch" when spawning subagents
4. **No task CRUD** — Can view but not create/edit/delete

---

## Development

```bash
# Install dependencies
cd /root/.openclaw/workspace/app
npm install

# Development mode (hot reload)
npm run dev

# Production build
npm run build

# Start backend
python server/api.py
```

---

## Future Enhancements

- [ ] Fix navigation (section switching)
- [ ] Wire chat to Athena's real session
- [ ] Add task CRUD operations
- [ ] Real-time updates via SSE
- [ ] Model switching from UI
- [ ] Subagent control panel
- [ ] Telegram bot integration

---

_The dashboard provides visual oversight of Athena's operations. Currently deployed but needs more functionality._
