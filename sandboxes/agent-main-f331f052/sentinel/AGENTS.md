# AGENTS.md — Sentinel Agent Entry

> Add this Sentinel entry to your existing AGENTS.md file in your OpenClaw workspace.

---

## Agent: Sentinel

```yaml
id: sentinel
name: Sentinel
description: >
  World news intelligence subagent. Monitors WorldMonitor.app and major news
  sources around the clock. Kenya-priority — always leads with Kenyan news.
  Delivers routine briefings every 6 hours and instant alerts for breaking
  Kenya news. Spawn this agent for any news, current events, or world affairs
  query.
soul: ./sentinel/SOUL.md
skills:
  - ./sentinel/skills/world-monitor
workspace: ./sentinel/workspace/
cron:
  - schedule: "0 */6 * * *" # Every 6 hours — full sweep
    task: "Run full Tier 1+2 news sweep and send briefing to Athena"
  - schedule: "0 * * * *" # Every hour — Kenya quick check
    task: "Quick WorldMonitor.app + Kenya Tier 1 scan. Alert only if breaking."
routing:
  keywords:
    - news
    - briefing
    - what's happening
    - Kenya
    - world news
    - breaking
    - headlines
    - current events
    - politics
    - economy
    - East Africa
  mention: "@sentinel"
channel_access: inherit
report_to: athena
direct_alert: true
```

---

## Handoff Rules (for Athena)

When owner asks about news, current events, or "what's happening":

1. @sentinel — Ping Sentinel for a live pull
2. Sentinel runs the world-monitor skill
3. Sentinel returns briefing to Athena
4. Athena relays to owner (or Sentinel delivers directly for breaking news)

Example triggers:
- "What's the news today?"
- "Anything happening in Kenya?"
- "Brief me"
- "What's going on in the world?"
- "Any breaking news?"
- "Follow [topic] for me"
