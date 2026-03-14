# Felicity Dashboard Spec

## Metrics

- **GitHub Activity**
  - Commits this week/month
  - Pull requests open/merged/closed
  - Code review count and avg time
  - Lines of code added/removed

- **Project Health**
  - Build status (passing/failing)
  - Test coverage percentage
  - Open issues by priority
  - Deployment frequency

- **Productivity**
  - Coding hours tracked
  - Tasks completed (from Jira/Linear)
  - Cycle time (idea → shipped)
  - Burndown progress

- **Learning & Growth**
  - Skills learned this quarter
  - Courses/tutorials completed
  - Documentation contributions

- **Agent Performance** (if applicable)
  - Tasks handled by subagents
  - Success rate
  - Response time

---

## Tools

- **GitHub Integration**
  - PR list with status badges
  - Commit activity graph
  - Issue tracker view

- **CI/CD Monitor**
  - Vercel/Netlify deployments
  - GitHub Actions status
  - Build times

- **Project Management**
  - Jira/Linear integration
  - Sprint board preview
  - Task quick-add

- **Terminal/Code Stats**
  - WakaTime integration
  - Language breakdown
  - Editor session tracking

- **Weather & Time**
  - Local weather (for planning outdoor breaks)
  - World clock for async comms

---

## Features

- **Quick Actions Panel**
  - Create new branch
  - Open PR template
  - Run common scripts
  - Deploy shortcut

- **Real-time Notifications**
  - Build failures alerts
  - PR review requests
  - Mentions anywhere

- **Keyboard Shortcuts**
  - `g p` → go to projects
  - `g b` → go to builds
  - `g r` → go to reviews
  - `?` → show all shortcuts

- **Dark/Light Mode**
  - Auto-detect system preference
  - Manual toggle

- **Widget Customization**
  - Drag-and-drop layout
  - Show/hide widgets
  - Compact/detailed view toggle

- **Quick Search**
  - Search issues, PRs, commits
  - Command palette style (`Cmd+K`)

---

## Layout Suggestion

```
┌─────────────────────────────────────────────────────────┐
│  Quick Search (Cmd+K)                    [Weather] [⚙] │
├────────────────┬────────────────┬─────────────────────┤
│ GitHub Activity│ CI/CD Status   │ Tasks (Sprint)       │
│ - 12 commits   │ ✅ 3 passing   │ 5/12 done            │
│ - 3 PRs open   │ 🔄 1 building  │ ████████░░ 67%       │
│ - 2 reviews    │ ❌ 1 failed    │ [View Board]         │
├────────────────┴────────────────┴─────────────────────┤
│ Recent PRs                            [View All →]     │
│ [PR #142] feat/auth-flow    ✅ merged                  │
│ [PR #143] fix/memory-leak   🔄 review                  │
├─────────────────────────────────────────────────────────┤
│ Quick Actions: [New Branch] [Run Tests] [Deploy Staging]│
└─────────────────────────────────────────────────────────┘
```

---

## Tech Stack

- React 19
- Vite
- Tailwind CSS (or CSS Modules)
- GitHub API
- Recharts for graphs
- Zustand for state
