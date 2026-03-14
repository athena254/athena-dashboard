# Basil (Butler) Dashboard Specification

**Agent:** Basil ("The Butler")  
**Role:** Service orchestration, user assistance, and task coordination  
**Created:** 2026-03-10  
**Status:** Specification

---

## Overview

Basil serves as the personal butler agent within the Athena ecosystem — handling service requests, coordinating task execution across other agents, managing user satisfaction, and ensuring smooth operational flow. This dashboard provides real-time visibility into Basil's performance and service quality.

---

## Dashboard Sections

### 1. Service Metrics

| Metric | Description | Data Source |
|--------|-------------|-------------|
| **Requests Received** | Total incoming requests (all types) | Gateway message log |
| **Requests Fulfilled** | Successfully completed requests | Task execution records |
| **Requests Failed** | Failed or timed-out requests | Error logs |
| **Success Rate** | % of requests fulfilled successfully | Calculated: fulfilled / received |
| **Avg Response Time** | Time from request receipt to first response | Message timestamps |
| **Active Sessions** | Currently active user sessions | Session manager |
| **Uptime** | Agent availability percentage | Health check system |

#### Visual Indicators
- Success Rate: Green (>95%), Yellow (80-95%), Red (<80%)
- Response Time: Green (<2s), Yellow (2-5s), Red (>5s)
- Uptime: Green (>99%), Yellow (95-99%), Red (<95%)

---

### 2. Task Completion

| Metric | Description | Data Source |
|--------|-------------|-------------|
| **Total Tasks** | All tasks dispatched by Basil | Task queue |
| **Tasks Completed** | Successfully completed tasks | Task outcomes |
| **Tasks Pending** | Tasks awaiting execution | Task queue |
| **Tasks In Progress** | Currently executing tasks | Active task list |
| **Tasks Failed** | Failed task executions | Error logs |
| **Completion Rate** | % of tasks completed successfully | Calculated |
| **Avg Task Duration** | Average time per task completion | Execution timestamps |

#### Task Categories (optional breakdown)
- **Direct:** Tasks Basil executes directly
- **Delegated:** Tasks handed to other agents (Sterling, Ishtar, etc.)
- **Scheduled:** Recurring automated tasks

#### Visual Indicators
- Completion Rate: Green (>90%), Yellow (70-90%), Red (<70%)
- Pending Tasks: Trend indicator (↑↓)

---

### 3. User Satisfaction

| Metric | Description | Data Source |
|--------|-------------|-------------|
| **Total Interactions** | Unique user interaction sessions | Session logs |
| **Satisfied Users** | Sessions marked as positive | Feedback records |
| **Dissatisfied Users** | Sessions marked as negative | Feedback records |
| **Satisfaction Score** | % of positive interactions | Calculated |
| **Repeat Users** | Users with 2+ sessions | Session analytics |
| **NPS-like Score** | Promoters - Detractors (scaled 0-100) | Weighted feedback |
| **Feedback Count** | Total explicit feedback received | Feedback log |

#### Feedback Collection
- Post-task prompts (optional thumbs up/down)
- Periodic satisfaction surveys
- Explicit complaint tracking

#### Visual Indicators
- Satisfaction Score: Green (>85%), Yellow (60-85%), Red (<60%)
- Repeat Users: Growth trend indicator

---

## Dashboard Layout (Proposed)

```
┌─────────────────────────────────────────────────────────────┐
│  BASIL (BUTLER) - SERVICE DASHBOARD                        │
├─────────────────────────────────────────────────────────────┤
│  Status: ● ONLINE | Uptime: 99.9% | Active Sessions: 3     │
├───────────────────────┬─────────────────────────────────────┤
│  SERVICE METRICS     │  TASK COMPLETION                    │
│  ─────────────────   │  ───────────────                    │
│  Requests: 247       │  Total: 183                         │
│  Success: 96.3%      │  Done: 171  |  Pending: 8            │
│  Avg Response: 1.2s  │  Failed: 4  |  In Progress: 2       │
│                      │  Completion: 93.4% | Avg: 4.3s       │
├───────────────────────┴─────────────────────────────────────┤
│  USER SATISFACTION                                          │
│  ─────────────────                                          │
│  Interactions: 89    |    Satisfied: 78    |    Score: 87.6%│
│  Repeat Users: 42   |    NPS-like: +62    |    Feedback: 23│
├─────────────────────────────────────────────────────────────┤
│  Recent Activity Feed (last 5 events)                       │
│  ─────────────────────────────────────────                  │
│  • 14:32 - Task completed for @user1 (weather check)        │
│  • 14:28 - Delegated to Sterling (API health check)         │
│  • 14:15 - User @user2 satisfaction: 👍                     │
│  • 14:02 - Task failed: Email send (timeout)               │
│  • 13:55 - Request received from @user3                     │
└─────────────────────────────────────────────────────────────┘
```

---

## Implementation Notes

1. **Data Sources:** Hook into Athena's gateway message logs, task queue system, and session manager
2. **Refresh Rate:** Real-time (push) or 30-second polling
3. **Historical Data:** Store daily/weekly aggregates for trend analysis
4. **Integration:** Use existing `/workspace/athena-live/` infrastructure (React + Vite)
5. **API Endpoints:** Create `/api/basil/metrics` for each section

---

## Future Enhancements

- [ ] Task category breakdown (direct vs delegated)
- [ ] User segment analysis (power users vs casual)
- [ ] Response time histograms
- [ ] Sentiment trend charts
- [ ] Alerting on degraded metrics
- [ ] Export to CSV/PDF

---

*End of Specification*
