# Supermemory API Examples

## Authentication

All API requests require Bearer token authentication:
```bash
export SUPERMEMORY_API_KEY="sm_your_api_key_here"
```

## Core Endpoints

### 1. Save Document/Memory

```bash
curl -X POST https://api.supermemory.ai/v3/documents \
  -H "Authorization: Bearer $SUPERMEMORY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "User prefers React with TypeScript for frontend development",
    "containerTags": ["user-dismas", "preferences"],
    "title": "Frontend Preferences"
  }'
```

**Response:**
```json
{
  "id": "doc_abc123",
  "content": "User prefers React with TypeScript...",
  "containerTags": ["user-dismas", "preferences"],
  "createdAt": "2026-02-19T06:00:00Z"
}
```

### 2. Search Memories

```bash
curl -X POST https://api.supermemory.ai/v3/search \
  -H "Authorization: Bearer $SUPERMEMORY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "frontend development preferences",
    "containerTags": ["user-dismas"],
    "limit": 10,
    "includeFullDocs": true
  }'
```

**Response:**
```json
{
  "results": [
    {
      "id": "doc_abc123",
      "content": "User prefers React with TypeScript...",
      "score": 0.92,
      "containerTags": ["user-dismas", "preferences"]
    }
  ]
}
```

### 3. Get User Profile (v4)

```bash
curl -X GET https://api.supermemory.ai/v4/profile \
  -H "Authorization: Bearer $SUPERMEMORY_API_KEY" \
  -H "x-sm-container-tag: user-dismas"
```

**Response:**
```json
{
  "userId": "user-123",
  "profile": {
    "staticFacts": [
      "Prefers React with TypeScript",
      "Uses dark mode"
    ],
    "dynamicContext": [
      "Currently building Athena AI orchestrator",
      "Working on dashboard frontend"
    ]
  }
}
```

### 4. Delete Memory

```bash
curl -X DELETE https://api.supermemory.ai/v3/documents/doc_abc123 \
  -H "Authorization: Bearer $SUPERMEMORY_API_KEY"
```

### 5. List Documents

```bash
curl -X GET "https://api.supermemory.ai/v3/documents?containerTags=user-dismas&limit=20" \
  -H "Authorization: Bearer $SUPERMEMORY_API_KEY"
```

## Advanced Usage

### Batch Save Multiple Memories

```bash
curl -X POST https://api.supermemory.ai/v3/documents/batch \
  -H "Authorization: Bearer $SUPERMEMORY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "documents": [
      {
        "content": "User meeting notes: Discussed Q1 roadmap",
        "containerTags": ["meetings", "2026-q1"]
      },
      {
        "content": "Decision: Use QMD for knowledge search",
        "containerTags": ["decisions", "tools"]
      }
    ]
  }'
```

### Search with Filters

```bash
curl -X POST https://api.supermemory.ai/v3/search \
  -H "Authorization: Bearer $SUPERMEMORY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "agent architecture",
    "containerTags": ["athena-project"],
    "dateFrom": "2026-02-01",
    "dateTo": "2026-02-19",
    "limit": 10
  }'
```

### Update Document

```bash
curl -X PUT https://api.supermemory.ai/v3/documents/doc_abc123 \
  -H "Authorization: Bearer $SUPERMEMORY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Updated: User prefers React with TypeScript and Next.js 15",
    "containerTags": ["user-dismas", "preferences", "updated"]
  }'
```

## Error Handling

**401 Unauthorized:**
```json
{
  "error": "Invalid API key"
}
```

**404 Not Found:**
```json
{
  "error": "Document not found"
}
```

**429 Rate Limited:**
```json
{
  "error": "Rate limit exceeded",
  "retryAfter": 60
}
```

## Rate Limits

- **Free tier:** 100 requests/minute
- **Pro tier:** 1000 requests/minute
- **Enterprise:** Custom limits

## Best Practices

1. **Always use containerTags** to organize memories by user/project
2. **Keep memories concise** - 1-3 sentences per memory
3. **Use descriptive titles** for easier retrieval
4. **Tag related memories** with common containerTags
5. **Search before saving** to avoid duplicates
