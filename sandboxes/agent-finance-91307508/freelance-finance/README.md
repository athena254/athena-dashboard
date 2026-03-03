# 💰 Freelance Invoice & Cash Flow Tracker

A CLI tool for freelancers to track invoices, predict cash flow, and analyze client payment reliability.

## Problem It Solves

Freelancers often struggle with:
- **Lost track of overdue invoices** - Don't know which clients owe them money
- **No cash flow visibility** - Can't predict when payments will arrive
- **Ignoring late payment costs** - Don't realize the true cost of late payments (interest + opportunity cost)
- **Unknown client reliability** - Can't identify which clients are trustworthy payers

## What I Built

A fully functional Node.js CLI tool with:

| Feature | Description |
|---------|-------------|
| 📋 Invoice Management | Add, list, update, and delete invoices |
| ⚠️ Overdue Tracking | Alerts for overdue payments with "true cost" calculations |
| 💰 Cash Flow Forecast | Predict expected payments based on due dates |
| 👥 Client Reliability Scores | Score each client based on payment history |
| 📊 Financial Stats | Overview of total invoiced, paid, pending, and overdue amounts |

## How to Use It

### Quick Start
```bash
cd /root/.openclaw/sandboxes/agent-finance-91307508/freelance-finance
node tracker.js demo
```

### Commands

**Add a new invoice:**
```bash
node tracker.js invoice add --client "Acme Corp" --amount 2500 --due 2026-03-15 --project "Website Redesign"
```

**List all invoices:**
```bash
node tracker.js invoice list
```

**List only pending invoices:**
```bash
node tracker.js invoice list --status pending
```

**Mark invoice as paid:**
```bash
node tracker.js invoice pay INV-0001 --date 2026-03-10
```

**Check overdue invoices:**
```bash
node tracker.js overdue
```

**View cash flow forecast:**
```bash
node tracker.js forecast --months 3
```

**View client reliability:**
```bash
node tracker.js clients
```

**View overall stats:**
```bash
node tracker.js stats
```

## Key Features Explained

### True Cost of Late Payments
When you mark an invoice as paid late, the tool calculates:
- **Interest cost**: Based on 8% annual rate
- **Opportunity cost**: What you could have earned investing that money (5% annual)
- **Total**: The real cost of the delay

### Client Reliability Score
Each client gets a score (0-100) based on:
- Percentage of on-time payments
- Average days late (penalized at 2 points per day)

### Data Storage
All data is stored in:
- `~/.freelance-tracker/invoices.json`
- `~/.freelance-tracker/clients.json`

## File Location

```
/root/.openclaw/sandboxes/agent-finance-91307508/freelance-finance/
├── tracker.js    # Main application
└── README.md     # This file
```

## Why This Is Useful

1. **No more forgotten invoices** - Always know what's outstanding
2. **Cash flow planning** - Predict when money will arrive
3. **Client insights** - Know which clients are reliable before taking big projects
4. **Late payment awareness** - Realize the true cost of late payments
5. **Simple CLI** - No complex GUI, just fast terminal access

---
*Built for the Finance Innovation Challenge*
