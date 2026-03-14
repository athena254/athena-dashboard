---
name: world-monitor
description: >
  World news monitoring skill with Kenya-priority intelligence. Use this skill
  when Sentinel needs to fetch, parse, and summarize news from WorldMonitor.app
  and other sources. Triggers on any briefing cycle, breaking news detection,
  or when the owner/Athena requests a news update. Always use this skill for
  news sweeps, not raw browser access alone.
---

# World Monitor Skill

Sentinel's core news-gathering and briefing skill.

---

## Step 1: Source Sweep

Fetch news in this order:

### WorldMonitor.app (Primary)
URL: https://worldmonitor.app
Focus: Global overview, trending stories, Africa section
Extract: Top 10 headlines + summaries

### Kenya Tier 1 Sources
1. https://nation.africa
2. https://standardmedia.co.ke
3. https://kbc.co.ke/news
4. https://the-star.co.ke
5. https://citizentv.co.ke/news
6. https://businessdailyafrica.com

### Global Tier 3
- "Kenya news today" site:reuters.com
- "Africa news today" site:aljazeera.com
- "East Africa news" today

---

## Step 2: Filter & Score

| Score | Meaning |
|-------|---------|
| 5 | Directly affects Kenya/owner — MUST include |
| 4 | Significant Kenya/Africa story |
| 3 | Global story with Kenya relevance |
| 2 | General world news worth knowing |
| 1 | Low relevance — skip |

Auto-skip:
- Celebrity gossip
- Sports (unless major Kenya)
- Stories older than 12h
- Duplicates

---

## Step 3: Breaking News Detection

Keywords: ["breaking", "urgent", "alert", "explosion", "attack", "protest", "emergency", "crisis", "arrest", "resign", "impeach", "flood", "fire", "CBK", "shilling", "election", "coup", "strike", "blackout"]

If in Kenya story:
1. Flag ⚡️ BREAKING
2. Report immediately
3. Notify owner directly

---

## Step 4: State Management

Update sentinel-state.json:
- last_sweep
- reported_stories (avoid duplicates)
- developing_stories

---

## Step 5: Format Briefing

🌍 SENTINEL BRIEFING — [Date & Time EAT]

🇰🇪 KENYA HEADLINES
• [Story] — [Why it matters]

🌐 WORLD WATCH
• [Story] — [Relevance]

⚡️ URGENT FLAGS
• [Breaking stories]

---

## Step 6: Deliver

- Routine → Athena with [SENTINEL-BRIEFING]
- Breaking → Direct to owner with [SENTINEL-ALERT]
- On-demand → Direct in conversation

---

## Quick Commands

| Command | Action |
|---------|--------|
| "brief me" | Full sweep |
| "Kenya news" | Kenya Tier 1 only |
| "World news" | Tier 3 global |
| "Breaking news" | Check now |
| "Follow [topic]" | Track as developing |
