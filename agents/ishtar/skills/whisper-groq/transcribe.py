#!/usr/bin/env python3
"""
Whisper Groq Transcription Tool
Usage: python3 transcribe.py <audio-file>
"""

import requests
import sys
import os

API_KEY = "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"
URL = "https://api.groq.com/openai/v1/audio/transcriptions"

MODELS = {
    "large": "whisper-large-v3",
    "turbo": "whisper-large-v3-turbo"
}

def transcribe(file_path, model="large"):
    if not os.path.exists(file_path):
        print(f"Error: File not found: {file_path}")
        sys.exit(1)
    
    print(f"Transcribing: {file_path}")
    print(f"Model: {model}")
    
    with open(file_path, "rb") as f:
        files = {
            "file": (os.path.basename(file_path), f, "audio/mpeg"),
            "model": (None, MODELS.get(model, MODELS["large"]))
        }
        headers = {
            "Authorization": f"Bearer {API_KEY}"
        }
        
        response = requests.post(URL, files=files, headers=headers)
        
        if response.status_code == 200:
            result = response.json()
            print("\n--- Transcription ---")
            print(result.get("text", ""))
            return result.get("text", "")
        else:
            print(f"Error: {response.status_code}")
            print(response.text)
            sys.exit(1)

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python3 transcribe.py <audio-file> [large|turbo]")
        sys.exit(1)
    
    model = sys.argv[2] if len(sys.argv) > 2 else "large"
    transcribe(sys.argv[1], model)
