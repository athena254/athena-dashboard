---
name: google-calendar
description: Google Calendar integration for checking events, scheduling, and reminders. Requires OAuth credentials.
license: MIT
compatibility: Requires Google OAuth credentials (~/.config/google-oauth/client_secret.json)
metadata:
  author: google
  version: "v3"
allowed-tools: Bash(curl), exec
---

# Google Calendar Integration

Access Google Calendar via REST API using OAuth 2.0.

## Quick Start

**Credentials:** Already saved at `~/.config/google-oauth/client_secret.json`

**Get Access Token:**
```bash
# First-time: Get authorization URL
AUTH_URL=$(cat ~/.config/google-oauth/client_secret.json | jq -r '.installed.auth_uri')
CLIENT_ID=$(cat ~/.config/google-oauth/client_secret.json | jq -r '.installed.client_id')
echo "Visit: $AUTH_URL?client_id=$CLIENT_ID&redirect_uri=http://localhost&response_type=code&scope=https://www.googleapis.com/auth/calendar.readonly"
```

**For now, use service account or personal token.**

## API Endpoints

### List Upcoming Events (Next 24h)
```bash
curl -s "https://www.googleapis.com/calendar/v3/calendars/primary/events" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -G \
  --data-urlencode "timeMin=$(date -u +%Y-%m-%dT%H:%M:%SZ)" \
  --data-urlencode "timeMax=$(date -u -d '+24 hours' +%Y-%m-%dT%H:%M:%SZ)" \
  --data-urlencode "orderBy=startTime" \
  --data-urlencode "singleEvents=true" \
  --data-urlencode "maxResults=10"
```

### List All Calendars
```bash
curl -s "https://www.googleapis.com/calendar/v3/users/me/calendarList" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Create Event
```bash
curl -X POST "https://www.googleapis.com/calendar/v3/calendars/primary/events" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "summary": "Team Meeting",
    "description": "Weekly sync",
    "start": {"dateTime": "2026-02-20T10:00:00+03:00", "timeZone": "Africa/Nairobi"},
    "end": {"dateTime": "2026-02-20T11:00:00+03:00", "timeZone": "Africa/Nairobi"}
  }'
```

## Usage in Heartbeats

**Check calendar every heartbeat:**
```bash
# Check for events in next 24h
EVENTS=$(curl -s "https://www.googleapis.com/calendar/v3/calendars/primary/events" \
  -H "Authorization: Bearer $TOKEN" \
  -G \
  --data-urlencode "timeMin=$(date -u +%Y-%m-%dT%H:%M:%SZ)" \
  --data-urlencode "timeMax=$(date -u -d '+24 hours' +%Y-%m-%dT%H:%M:%SZ)" \
  --data-urlencode "orderBy=startTime" \
  --data-urlencode "singleEvents=true" \
  --data-urlencode "maxResults=5")

# Parse and report
echo "$EVENTS" | jq -r '.items[] | "- \(.summary) at \(.start.dateTime)"'
```

## OAuth Token Management

**Store token:** `~/.config/google-oauth/access_token.json`
```json
{
  "access_token": "ya29.your_token_here",
  "refresh_token": "1//your_refresh_token",
  "expires_at": "2026-02-19T08:00:00Z"
}
```

**Refresh token (when expired):**
```bash
curl -X POST https://oauth2.googleapis.com/token \
  -d "client_id=YOUR_CLIENT_ID" \
  -d "client_secret=YOUR_CLIENT_SECRET" \
  -d "refresh_token=YOUR_REFRESH_TOKEN" \
  -d "grant_type=refresh_token"
```

## Best Practices

1. **Check calendar in heartbeats** — Look for events <24h away
2. **Cache tokens** — Don't re-authenticate every time
3. **Handle errors gracefully** — Token expiry, network issues
4. **Respect rate limits** — Google allows ~1M requests/day

## Resources

- **API Docs:** https://developers.google.com/calendar/api/v3/reference
- **OAuth Guide:** https://developers.google.com/identity/protocols/oauth2
- **Explorer:** https://developers.google.com/oauthplayground/
