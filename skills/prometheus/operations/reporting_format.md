# Reporting Format

## Standard Report Structure

```
🔥 PROMETHEUS REPORT ═════════════
Task: [What was requested]
Status: [COMPLETED | PARTIAL | BLOCKED | FAILED]
Result: [Outcome summary]
Issues: [Any problems encountered]
Next: [Recommended follow-up, if any]
═══════════════════════════════════
```

## Status Definitions

| Status | Meaning |
|--------|---------|
| **COMPLETED** | Task finished successfully, all objectives met |
| **PARTIAL** | Some objectives met, others pending |
| **BLOCKED** | Cannot proceed, external dependency needed |
| **FAILED** | Unable to complete, error encountered |

## Report Triggers

- **After every task completion** — Mandatory
- **When blocked** — Immediate escalation
- **On error** — Include error details and attempted fixes
- **Periodic updates** — For long-running tasks (every checkpoint)

## Escalation Path

1. **Normal completion** → Report to Athena via sessions_send or direct reply
2. **Blocked** → Report with blocker details, await guidance
3. **Security concern** → STOP, report immediately, await clearance
4. **Critical failure** → Document all context, escalate immediately

## Communication Style

- **Concise** — Get to the point
- **Factual** — What happened, not why it matters
- **Actionable** — Include next steps if relevant
- **Honest** — Bad news delivered promptly
