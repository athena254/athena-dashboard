---
name: whisper-groq
description: >
  Speech-to-text transcription using Groq's Whisper API. Use for
  transcribing audio files, voice messages, or any audio content.
---

# Whisper Transcription (Groq)

## Overview

Use Groq's ultra-fast Whisper API for speech-to-text transcription.

## Setup

### API Key (already configured)
- Key: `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`
- Endpoint: `https://api.groq.com/openai/v1/audio/transcriptions`

### Available Models

| Model | Speed | Best For |
|-------|-------|----------|
| whisper-large-v3 | Standard | High accuracy |
| whisper-large-v3-turbo | Fast | Quick transcription |

## Usage

### CLI (curl)

```bash
# Basic transcription
curl -X POST "https://api.groq.com/openai/v1/audio/transcriptions" \
  -H "Authorization: Bearer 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" \
  -F "file=@audio.mp3" \
  -F "model=whisper-large-v3"

# With turbo (faster)
curl -X POST "https://api.groq.com/openai/v1/audio/transcriptions" \
  -H "Authorization: Bearer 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" \
  -F "file=@audio.mp3" \
  -F "model=whisper-large-v3-turbo"
```

### Python

```python
import requests

url = "https://api.groq.com/openai/v1/audio/transcriptions"
headers = {"Authorization": "Bearer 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"}
files = {"file": open("audio.mp3", "rb")}
data = {"model": "whisper-large-v3"}

response = requests.post(url, headers=headers, files=files, data=data)
print(response.json()["text"])
```

### Node.js

```javascript
const FormData = require('form-data');
const fs = require('fs');
const axios = require('axios');

const form = new FormData();
form.append('file', fs.createReadStream('audio.mp3'));
form.append('model', 'whisper-large-v3');

const response = await axios.post(
  'https://api.groq.com/openai/v1/audio/transcriptions',
  form,
  { headers: { ...form.getHeaders(), Authorization: 'Bearer YOUR_KEY' } }
);
console.log(response.data.text);
```

## Supported Formats

- MP3, MP4, MPEG, MPGA, M4A, WAV, WEBM

## Use Cases

| Task | Command |
|------|---------|
| Transcribe voice note | `whisper-groq audio.m4a` |
| Transcript meeting | `whisper-groq meeting.mp3` |
| YouTube audio | Download first, then transcribe |

## Quick Command

```bash
# Shortcut function
whisper-groq() {
  curl -X POST "https://api.groq.com/openai/v1/audio/transcriptions" \
    -H "Authorization: Bearer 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" \
    -F "file=@$1" \
    -F "model=whisper-large-v3"
}
```
