# agent-browser Skill

**Source:** https://github.com/vercel-labs/agent-browser

**Description:** Fast headless browser automation CLI designed for AI agents. Uses Rust CLI with Node.js daemon for sub-millisecond parsing overhead.

## Installation Status

✅ **Installed globally** via npm
✅ **Chromium browser** downloaded and ready
✅ **System dependencies** installed (Linux)

## Quick Start

```bash
# Open a page
agent-browser open example.com

# Get accessibility tree with refs (optimal for AI)
agent-browser snapshot -i

# Interact using refs
agent-browser click @e1
agent-browser fill @e2 "text"

# Take screenshot
agent-browser screenshot page.png

# Close browser
agent-browser close
```

## Core Workflow (AI-Optimized)

1. **Navigate:** `agent-browser open <url>`
2. **Snapshot:** `agent-browser snapshot -i` (interactive elements only)
3. **Identify:** AI parses snapshot output for ref IDs (@e1, @e2, etc.)
4. **Interact:** `agent-browser click @e1` or `fill @e2 "text"`
5. **Repeat:** Re-snapshot after page changes

## Key Commands

### Navigation
```bash
agent-browser open <url>              # Navigate to URL
agent-browser back                    # Go back
agent-browser forward                 # Go forward
agent-browser reload                  # Reload page
agent-browser close                   # Close browser
```

### Interaction
```bash
agent-browser click @e1               # Click by ref
agent-browser dblclick @e2            # Double-click
agent-browser fill @e3 "text"         # Clear and fill input
agent-browser type @e4 "text"         # Type (no clear)
agent-browser press Enter             # Press key
agent-browser hover @e5               # Hover element
agent-browser check @e6               # Check checkbox
agent-browser uncheck @e7             # Uncheck checkbox
```

### Get Info
```bash
agent-browser get text @e1            # Get text content
agent-browser get html @e2            # Get innerHTML
agent-browser get value @e3           # Get input value
agent-browser get title               # Get page title
agent-browser get url                 # Get current URL
agent-browser get count ".item"       # Count elements
```

### State Checks
```bash
agent-browser is visible @e1          # Check if visible
agent-browser is enabled @e2          # Check if enabled
agent-browser is checked @e3          # Check if checked
```

### Find Elements (Semantic)
```bash
agent-browser find role button click --name "Submit"
agent-browser find text "Sign In" click
agent-browser find label "Email" fill "test@test.com"
agent-browser find first ".item" click
agent-browser find nth 2 "a" text
```

### Screenshots & PDF
```bash
agent-browser screenshot page.png     # Screenshot
agent-browser screenshot --full       # Full page
agent-browser screenshot --annotate   # With numbered labels
agent-browser pdf output.pdf          # Save as PDF
```

### Wait
```bash
agent-browser wait @e1                # Wait for element
agent-browser wait 2000               # Wait 2 seconds
agent-browser wait --text "Welcome"   # Wait for text
agent-browser wait --load networkidle # Wait for network idle
```

### Tabs & Frames
```bash
agent-browser tab                     # List tabs
agent-browser tab new [url]           # New tab
agent-browser tab 2                   # Switch to tab 2
agent-browser tab close [n]           # Close tab
agent-browser frame <sel>             # Switch to iframe
agent-browser frame main              # Back to main frame
```

### Storage & Cookies
```bash
agent-browser cookies                 # Get all cookies
agent-browser cookies set name value  # Set cookie
agent-browser cookies clear           # Clear cookies
agent-browser storage local           # Get localStorage
agent-browser storage local set k v  # Set localStorage
```

## Snapshot Options

```bash
agent-browser snapshot                # Full tree
agent-browser snapshot -i             # Interactive only (buttons, inputs, links)
agent-browser snapshot -i -C          # Include cursor-interactive (divs with onclick)
agent-browser snapshot -c             # Compact (remove empty structural elements)
agent-browser snapshot -d 3           # Limit depth to 3 levels
agent-browser snapshot -s "#main"     # Scope to CSS selector
```

## Session Management

### Isolated Sessions
```bash
agent-browser --session agent1 open site-a.com
agent-browser --session agent2 open site-b.com
AGENT_BROWSER_SESSION=agent1 agent-browser click "#btn"
agent-browser session list            # List active sessions
```

### Persistent Profiles
```bash
# Persist cookies/logins across restarts
agent-browser --profile ~/.myapp-profile open myapp.com
```

### Auto-save State
```bash
# Auto-save/restore session state
agent-browser --session-name twitter open twitter.com
# State stored in ~/.agent-browser/sessions/
```

## Advanced Features

### JSON Output (for AI parsing)
```bash
agent-browser snapshot -i --json
agent-browser get text @e1 --json
agent-browser is visible @e2 --json
```

### Command Chaining
```bash
agent-browser open example.com && agent-browser snapshot -i
agent-browser fill @e1 "user" && agent-browser fill @e2 "pass" && agent-browser click @e3
```

### Custom Viewport/Device
```bash
agent-browser set viewport 1280 720
agent-browser set device "iPhone 14"
agent-browser set geo 40.7128 -74.0060  # NYC
```

### Network Control
```bash
agent-browser network route "*/api/*" --abort    # Block API calls
agent-browser network route "*/api/*" --body '{}' # Mock responses
agent-browser network requests                   # View tracked requests
```

### Authentication Headers
```bash
# Skip login flows with auth headers
agent-browser open api.example.com --headers '{"Authorization": "Bearer <token>"}'
```

### CDP Mode (Connect to Existing Browser)
```bash
# Start Chrome with: google-chrome --remote-debugging-port=9222
agent-browser connect 9222
agent-browser --cdp 9222 snapshot
```

### Auto-Connect
```bash
# Auto-discover running Chrome with remote debugging
agent-browser --auto-connect open example.com
```

## Configuration

Create `agent-browser.json` for persistent defaults:

```json
{
  "headed": false,
  "viewport": { "width": 1280, "height": 720 },
  "timeout": 30000,
  "ignoreHttpsErrors": true
}
```

Locations (lowest to highest priority):
- `~/.agent-browser/config.json` — user-level
- `./agent-browser.json` — project-level
- `AGENT_BROWSER_*` env vars
- CLI flags (highest priority)

## Environment Variables

```bash
AGENT_BROWSER_SESSION=name          # Isolated session
AGENT_BROWSER_SESSION_NAME=name     # Auto-save/restore state
AGENT_BROWSER_PROFILE=path          # Persistent profile
AGENT_BROWSER_STATE=path            # Load state from JSON
AGENT_BROWSER_EXECUTABLE_PATH=path  # Custom browser
AGENT_BROWSER_PROXY=url             # Proxy server
AGENT_BROWSER_USER_AGENT=ua         # Custom UA
AGENT_BROWSER_AUTO_CONNECT=1        # Auto-discover Chrome
AGENT_BROWSER_ENCRYPTION_KEY=key    # 64-char hex for state encryption
```

## Cloud Providers

### Browserbase
```bash
export BROWSERBASE_API_KEY="key"
export BROWSERBASE_PROJECT_ID="id"
agent-browser -p browserbase open example.com
```

### Browser Use
```bash
export BROWSER_USE_API_KEY="key"
agent-browser -p browseruse open example.com
```

### Kernel
```bash
export KERNEL_API_KEY="key"
agent-browser -p kernel open example.com
```

## Troubleshooting

### Browser Won't Start
```bash
# Reinstall dependencies
agent-browser install --with-deps
```

### Element Not Found
- Use `snapshot -i` to get fresh refs
- Try semantic locators: `find role button --name "Submit"`
- Wait for element: `wait @e1`

### Session Stuck
```bash
# List sessions
agent-browser session list

# Close specific session
agent-browser --session stuck close
```

## Best Practices

1. **Always use refs from snapshot** — Don't guess selectors
2. **Re-snapshot after navigation** — Refs become stale
3. **Use `-i` flag** — Reduces snapshot size, faster parsing
4. **Chain commands with `&&`** — More efficient than separate calls
5. **Use `--json` for AI** — Machine-readable output
6. **Sessions for parallel work** — Isolate different tasks
7. **Profiles for auth** — Persist logins across sessions

## Architecture

- **Rust CLI** — Fast native binary, sub-millisecond parsing
- **Node.js Daemon** — Manages Playwright browser instance
- **Chromium** — Default browser (Firefox/WebKit supported)
- **Client-Daemon** — Daemon persists between commands for speed

## License

Apache-2.0
