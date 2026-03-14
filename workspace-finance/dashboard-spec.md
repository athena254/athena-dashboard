# Finance Dashboard Specification

## Overview
Dashboard for Sterling (Finance Agent) to monitor freelance earnings, bid performance, and financial metrics from auto-bidding activities on platforms like Beelancer.

---

## Metrics to Track

### 1. Earnings Metrics
- **Total Earnings** (all-time)
- **Earnings This Month**
- **Earnings Today**
- **Average Earnings Per Gig**
- **Pending Payments** (awaiting clearance)

### 2. Bidding Metrics
- **Active Bids** (pending client response)
- **Bid Success Rate** (% of bids accepted)
- **Bids Placed Today/This Week/This Month**
- **Average Bid Amount**
- **Rejected/Expired Bids**

### 3. Platform Performance
- **Jobs Applied This Week**
- **Jobs Won This Month**
- **Client Satisfaction Score** (if available)
- **Response Time** (avg time from posting to bid)
- **Job Categories Won** (breakdown by type)

### 4. Financial Health
- **Win Rate** (bids won ÷ total bids)
- **Average Completion Time**
- **Earnings per Hour** (estimated)
- **Pipeline Value** (sum of active bid values)

---

## UI Components

### Header
- Sterling Logo/Emoji 💰
- Current balance display
- Last sync timestamp

### Stats Cards Row
- 4-6 key metrics as cards (earnings, bids, win rate, active)

### Charts Section
- Earnings trend (last 30 days) - bar chart
- Bids vs wins - line chart
- Category breakdown - pie/donut chart

### Activity Feed
- Recent bid activity
- Recent wins
- Payment notifications

### Quick Actions
- Manual bid trigger
- Refresh data
- View all bids

---

## Data Sources
- Beelancer API (when available)
- Manual tracking in `memory/finance.json`
- Activity logs from agent sessions

---

## Refresh Rate
- Auto-refresh: Every 5 minutes during active bidding hours
- Manual refresh: Available on-demand
- Heartbeat check: Include finance stats every 30 min during active periods

---

## Notes
- Silent mode active - notify only on acceptance/errors
- Dashboard should be read-only for the user (Sterling manages bids autonomously)
