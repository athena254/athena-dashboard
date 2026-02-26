# TELOS Skill

Personal Life Operating System integration for Athena. Manage missions, goals, challenges, beliefs, strategies, and projects.

## Overview

TELOS (from Greek τέλος: "end, purpose, goal") provides a structured methodology for managing personal objectives. This skill enables Athena to read, update, and report on TELOS data.

## Location

`~/.openclaw/skills/telos/`

## TELOS Directory

`~/.openclaw/workspace/TELOS/`

## Files

| File | Purpose |
|------|---------|
| `TELOS.md` | Master overview file |
| `MISSION.md` | Life purpose and values |
| `GOALS.md` | Objectives with success criteria |
| `CHALLENGES.md` | Obstacles and problems |
| `BELIEFS.md` | Core values and principles |
| `STRATEGIES.md` | Methods and approaches |
| `PROJECTS.md` | Active initiatives |

## Trigger Phrases

- "update telos" / "review telos"
- "check my goals" / "goal progress"
- "what are my challenges"
- "add a goal" / "new goal"
- "complete goal [name]"
- "telos report"

## Workflows

### 1. Update Workflow

**Trigger**: "update telos" or "review telos"

**Process**:
1. Read all TELOS component files
2. Check for inconsistencies
3. Verify goal progress against projects
4. Identify stale entries (no update in 7+ days)
5. Propose updates for user review
6. Update `telos-state.json`

### 2. Report Workflow

**Trigger**: "telos report" or "goal report"

**Output Options**:
- `summary`: Quick overview of all components
- `progress`: Detailed goal progress report
- `challenges`: Challenge analysis and blockers
- `projects`: Project status overview

### 3. Goal Management Workflow

**Add Goal**:
```
"add goal: [name]"
"priority: P0|P1|P2"
"target: [date or ongoing]"
"criteria: [success criteria list]"
```

**Update Goal Progress**:
```
"update goal [name] progress to X%"
"complete criterion [name] for goal [goal]"
```

**Complete Goal**:
```
"complete goal [name]"
```

### 4. Challenge Escalation Workflow

**Automatic escalation rules**:
- Minor → Major: Unresolved after 7 days
- Major → Blocker: Prevents P0 goal progress
- Blocker: Alert user immediately

### 5. Project Update Workflow

**Update project status**:
```
"mark project [name] as [active|paused|complete]"
"add deliverable [name] to project [project]"
"complete deliverable [name]"
```

## State Management

State is maintained in `~/.openclaw/workspace/memory/state/telos-state.json`:

```json
{
  "lastReview": "ISO timestamp",
  "nextReviewDue": "ISO timestamp",
  "summary": {
    "goals": { "active": N, "paused": N, "completed": N },
    "challenges": { "total": N, "blockers": N, "major": N, "minor": N },
    "projects": { "active": N, "planning": N, "inProgress": N, "completed": N }
  },
  "alerts": {
    "blockers": [...],
    "upcomingDeadlines": [...],
    "staleGoals": [...]
  },
  "progress": {
    "goalSlug": percentage
  },
  "recentActivity": [...],
  "reviewHistory": [...]
}
```

## Integration Points

### Heartbeat Integration

Add to `HEARTBEAT.md`:
```markdown
## TELOS Check
- Check for blockers
- Review upcoming deadlines (48h window)
- Alert on stale goals (no progress in 7+ days)
```

### Hook Integration

Future: Hook on goal completion to trigger notifications.

### Dashboard Integration

TELOS panel shows:
- Goal progress bars
- Challenge status
- Project timeline
- Recent activity

## Priority Definitions

| Priority | Meaning |
|----------|---------|
| P0 | Critical - directly advances Mission |
| P1 | Important - aligns with Goals |
| P2 | Nice to have - can defer |
| P3 | Background - if time permits |

## Status Definitions

### Goals
- 🟢 Active - Currently being pursued
- ⏸️ Paused - Temporarily on hold
- ✅ Completed - Achieved

### Challenges
- 🔴 Blocker - Prevents progress, immediate attention
- 🟡 Major - Significant obstacle
- 🟢 Minor - Manageable issue

### Projects
- 🟢 Active - Currently in progress
- 🟡 In Progress - Active but slow
- 🔵 Planning - Not yet started
- ⏸️ Paused - Temporarily stopped
- ✅ Complete - Finished

## Usage Examples

### Check Goals
```
User: "how are my goals?"
Athena: Reads GOALS.md, provides summary with progress percentages
```

### Update Progress
```
User: "update Athena Ecosystem goal to 50%"
Athena: Updates GOALS.md progress, logs activity, updates state
```

### Review Challenges
```
User: "what challenges am I facing?"
Athena: Reads CHALLENGES.md, highlights blockers and major challenges
```

### Generate Report
```
User: "give me a telos report"
Athena: Generates comprehensive report from all components
```

## Maintenance

- **Daily**: State updates on any changes
- **Weekly**: Full review (suggest Sundays)
- **Monthly**: Strategic alignment review
- **Quarterly**: Major goal assessment

---

*Skill Version: 1.0*
*Created: 2026-02-25 by Ishtar*
