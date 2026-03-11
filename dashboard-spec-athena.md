# OpenClaw — Athena System Dashboard
## Specification Repository

This repository contains all product and design specifications for the OpenClaw web dashboard — the control interface for Athena and her full agent network.

This is a spec-only repository. No production code lives here.
All specs are written to be handed directly to an AI IDE or developer for implementation.

---

## Repository Structure

/
├── README.md ← You are here
├── ARCHITECTURE.md ← System-wide structure & principles
│
├── pages/
│ ├── DASHBOARD.md ← Main dashboard spec
│ ├── CHAT.md ← Chat interface spec
│ ├── APPS.md ← Built apps gallery spec
│ ├── META_AGENTS.md ← Meta agent creation page spec
│ ├── DIVISIONS.md ← Divisions & org chart spec
│ └── STATS.md ← Agent performance & tracking spec
│
├── agents/
│ ├── ATHENA.md ← Athena's personal page spec
│ ├── DELVER.md ← Delver's personal page spec
│ ├── STERLING.md ← Sterling's personal page spec
│ ├── SQUIRE.md ← Squire's personal page spec
│ ├── HERMES.md ← Hermes's personal page spec
│ ├── FELICITY.md ← Felicity's personal page spec
│ ├── PROMETHEUS.md ← Prometheus's personal page spec
│ ├── NEXUS.md ← Nexus's personal page spec
│ ├── CISCO.md ← Cisco's personal page spec
│ ├── THEMIS.md ← THEMIS's personal page spec
│ ├── BUTLER.md ← Butler's personal page spec
│ ├── ATLAS.md ← Atlas's personal page spec
│ └── SENTINEL.md ← Sentinel's personal page spec
│
├── system/
│ ├── DESIGN_SYSTEM.md ← Colors, fonts, components, tokens
│ ├── NAVIGATION.md ← Global nav & routing spec
│ ├── NOTIFICATIONS.md ← Notification & alert behavior spec
│ └── AUTH.md ← Authentication & access spec
│
└── prompts/
 ├── AGENT_PAGE_BRIEF.md ← Prompt used to ask agents about their page
 └── IMPROVEMENT_PROMPTS.md ← All system prompt improvements in one place

---

## Core Principles

1. Silence is health — the UI does not surface noise. Only critical events interrupt the user.
2. Each agent is a person — their page reflects their identity, not a generic template.
3. The user is always in control — every page has a direct line to the agent running it.
4. Real-time without clutter — live data streams in without cluttering the interface.
5. Built to grow — no hardcoded agent lists. The system expands automatically.

---

## Implementation Notes for the IDE

- All pages are defined as independent specs. Build them in any order.
- The design system in /system/DESIGN_SYSTEM.md must be read first.
- Agent pages follow a shared base layout but each has unique modules defined in their own file.
- Do not hardcode agent names or counts anywhere. Agents are loaded dynamically.
- Every page that shows agent data must handle agents being offline gracefully.
