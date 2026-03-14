# Research Dashboard Specification

## Overview

A real-time dashboard for Vesper (Research Agent) to track ongoing research tasks, discoveries, investigations, and knowledge synthesis. Built with React 19 + Vite, following the Athena design system.

## Tech Stack

- **Framework:** React 19 + Vite 7
- **Styling:** CSS Variables (Athena dark theme)
- **Icons:** Lucide
- **Deployment:** Vercel → Athena_OS repo

## UI/UX Specification

### Color Palette (Research Theme)

```css
--bg-primary: #0c0f1a;
--bg-secondary: #131a2b;
--bg-tertiary: #1a2235;
--bg-card: #151d2e;
--accent: #7c3aed;        /* Purple - research/wisdom */
--accent-hover: #8b5cf6;
--accent-dim: rgba(124, 58, 237, 0.15);
--accent-secondary: #06b6d4; /* Cyan - discovery */
--text-primary: #e8ecf4;
--text-secondary: #8b95a5;
--text-muted: #5a6475;
--border: #2a3548;
--success: #10b981;
--warning: #f59e0b;
--danger: #ef4444;
```

### Layout

**Structure:**
- Full-width container, max-width 1600px
- Responsive grid: 4-col → 3-col → 2-col → 1-col
- Navigation tabs at top
- Scrollable content area

**Responsive Breakpoints:**
- Desktop: 1024px+ (4 columns)
- Tablet: 768px-1023px (2 columns)
- Mobile: <768px (1 column)

### Components

#### 1. Header
- Logo/Title: "Vesper Research" with raven icon
- Status indicator (operational/degraded)
- Last sync timestamp

#### 2. Navigation Tabs
- **Overview** - Dashboard summary
- **Active Research** - Current investigations
- **Findings** - Discovered items & insights
- **Sources** - Reference materials
- **History** - Past research log

#### 3. Overview Tab Cards
- **Active Investigations** - Count + list
- **Findings This Week** - Number with trend
- **Sources Tracked** - Total count
- **Pending Reviews** - Items needing attention

#### 4. Active Research Card
- Research title
- Status (active/paused/completed)
- Priority indicator
- Progress percentage
- Last update timestamp
- Quick actions (pause, complete, archive)

#### 5. Findings Feed
- Chronological list of discoveries
- Each item shows:
  - Finding title/summary
  - Source attribution
  - Timestamp
  - Category tag
  - Relevance score (1-5 stars)

#### 6. Sources Panel
- List of tracked sources (URLs, documents, APIs)
- Source health status
- Last checked timestamp
- Quick refresh option

#### 7. Search/Filter Bar
- Search across all research
- Filter by: status, category, date range, priority

## Data Model

### Research Item
```typescript
interface ResearchItem {
  id: string;
  title: string;
  description: string;
  status: 'active' | 'paused' | 'completed' | 'archived';
  priority: 'low' | 'medium' | 'high' | 'critical';
  progress: number; // 0-100
  category: string;
  tags: string[];
  findings: Finding[];
  sources: Source[];
  createdAt: Date;
  updatedAt: Date;
}
```

### Finding
```typescript
interface Finding {
  id: string;
  title: string;
  summary: string;
  source: string;
  sourceUrl?: string;
  category: string;
  relevance: number; // 1-5
  timestamp: Date;
}
```

### Source
```typescript
interface Source {
  id: string;
  name: string;
  url: string;
  type: 'url' | 'document' | 'api' | 'database';
  status: 'active' | 'unavailable' | 'rate-limited';
  lastChecked: Date;
}
```

## Functionality

### Core Features
1. **Real-time status** - Auto-refresh every 30s
2. **Quick-add research** - Create new investigation inline
3. **Finding capture** - Add findings to active research
4. **Source management** - Add/track/remove sources
5. **Search & filter** - Full-text search across all items
6. **Export** - Export research summary as Markdown

### User Interactions
- Click card to expand details
- Inline editing for quick updates
- Drag-drop to reorder (future)
- Keyboard shortcuts (?, n, s, f)

### Data Persistence
- LocalStorage for demo
- API integration ready for production

## File Structure

```
/research-dashboard/
├── public/
│   └── data.json
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── NavTabs.jsx
│   │   ├── StatsCard.jsx
│   │   ├── ResearchCard.jsx
│   │   ├── FindingItem.jsx
│   │   ├── SourceItem.jsx
│   │   └── SearchBar.jsx
│   ├── hooks/
│   │   └── useResearch.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Acceptance Criteria

1. ✅ Dashboard loads with dark theme matching Athena design
2. ✅ All 5 navigation tabs functional
3. ✅ Stats cards display mock data correctly
4. ✅ Active research cards show status/progress
5. ✅ Findings feed displays chronological discoveries
6. ✅ Sources panel shows tracked references
7. ✅ Search filters results in real-time
8. ✅ Responsive layout works on all breakpoints
9. ✅ Lucide icons render properly
10. ✅ Ready for Vercel deployment
