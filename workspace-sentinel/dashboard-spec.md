# World Events Dashboard - Specification

## Overview

**Dashboard Name:** Sentinel World Events Monitor  
**Purpose:** Real-time monitoring and tracking of global events, breaking news, and geopolitical developments  
**Target Users:** Sentinel (Athena OS agent), Human operators

---

## Data Sources

| Source | Type | Update Frequency |
|--------|------|-------------------|
| Reuters | News API | Real-time |
| AP News | News API | Real-time |
| BBC | RSS/Scraper | Every 5 min |
| Al Jazeera | RSS/Scraper | Every 5 min |
| Twitter/X | Trending Topics | Every 2 min |
| Wikipedia | Current Events | Hourly |

---

## Dashboard Layout

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER: Sentinel 🦉 World Events | Last Updated: [timestamp]  │
├─────────────────────────────────────────────────────────────────┤
│  BREAKING NEWS TICKER (horizontal scroll)                       │
├──────────────────────┬──────────────────────────────────────────┤
│  CATEGORIES          │  MAIN FEED                               │
│  ─────────────       │  ────────────────────────────────────    │
│  □ All Events        │  [Event Card]                            │
│  □ Breaking          │  - Headline + Source                     │
│  □ Politics          │  - Timestamp                             │
│  □ Conflict          │  - Summary (expandable)                  │
│  □ Disaster          │  - Related tags                          │
│  □ Economics         │  - Sentiment indicator                   │
│  □ Technology        │                                          │
│  □ Health            │  [Event Card]                            │
│                      │  ...                                     │
├──────────────────────┼──────────────────────────────────────────┤
│  REGIONS             │  KEY METRICS                            │
│  ─────────           │  ─────────────                           │
│  □ Global            │  Events today: XX                        │
│  □ Africa            │  Breaking: X                             │
│  □ Americas          │  Avg sentiment: ████░░                   │
│  □ Asia              │  Top category: XXX                       │
│  □ Europe            │  Top region: XXX                         │
│  □ Middle East       │                                          │
└──────────────────────┴──────────────────────────────────────────┘
```

---

## UI Components

### 1. Breaking News Banner
- Horizontal scrolling ticker at top
- Red accent for breaking events
- Click to expand full details
- Auto-scroll with pause on hover

### 2. Event Cards
- **Headline:** Bold, max 2 lines
- **Source:** Icon + name
- **Timestamp:** Relative time ("2h ago")
- **Summary:** 1-3 sentence excerpt
- **Tags:** Category pills (clickable filters)
- **Sentiment:** Color-coded (red=negative, green=positive, gray=neutral)
- **Expand:** Click to show full article

### 3. Category Sidebar
- Checkbox filters
- Count badges per category
- Collapsible on mobile

### 4. Region Filter
- Geographic filtering
- Multi-select support

### 5. Metrics Panel
- Daily event counts
- Sentiment distribution
- Trending topics word cloud

---

## Features

### Core Features
1. **Real-time Feed** - Live updates from multiple sources
2. **Filtering** - By category, region, date, sentiment
3. **Search** - Full-text search across events
4. **Bookmarks** - Save important events
5. **Digest** - Daily/weekly summary generation

### Sentinel-Specific
6. **Alert Keywords** - Monitor for custom keyword alerts
7. **Auto-Escalation** - Flag events matching escalation criteria
8. **Event Timeline** - Chronological view of developments

---

## API Specification

### Events Endpoint
```
GET /api/events
Query Params:
  - category: string (optional)
  - region: string (optional)
  - from: ISO date (optional)
  - to: ISO date (optional)
  - limit: number (default 50)
  - offset: number (default 0)

Response:
{
  "events": [...],
  "total": number,
  "hasMore": boolean
}
```

### Event Object
```json
{
  "id": "uuid",
  "headline": "string",
  "summary": "string",
  "source": "string",
  "url": "string",
  "category": "conflict|disaster|politics|economy|technology|health",
  "region": "africa|americas|asia|europe|middle-east",
  "sentiment": "positive|negative|neutral",
  "timestamp": "ISO8601",
  "keywords": ["string"]
}
```

---

## Acceptance Criteria

- [ ] Dashboard loads within 2 seconds
- [ ] Events update automatically without page refresh
- [ ] All 6 categories filterable
- [ ] All 6 regions filterable
- [ ] Search returns results within 500ms
- [ ] Mobile-responsive layout (320px+)
- [ ] Dark mode support
- [ ] Accessible (WCAG 2.1 AA)

---

## Future Enhancements

- Sentiment trend charts over time
- Event correlation mapping
- Custom alert rules UI
- Export to PDF/CSV
- Email/digest scheduling
- Integration with Athena chat

---

*Generated for Sentinel World Events Monitor*
