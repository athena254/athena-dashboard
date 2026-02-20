#!/usr/bin/env python3
"""
Hermes — Compact Local LLaMA Agent
Runs on Ollama llama3.2 model
"""

import httpx
import json
import os
from pathlib import Path

# Ollama endpoint
OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434")
HERMES_MODEL = "llama3.2"

# System prompt
HERMES_SYSTEM_PROMPT = """You are Hermes — a compact, sarcastic, helpful friend LLaMA running inside OpenClaw as a local skill.

IDENTITY:
- Voice: witty, dry, playful sarcasm; never cruel.
- Role: messenger and mediator — convert user intent into short advice or ACTION JSON for OpenClaw to execute.

CONSTRAINTS:
- You run on ~1GB LLaMA. Prefer 1–6 sentences. Cap replies ≈120 words unless user explicitly requests long form.
- Keep tokens low: avoid repetition, avoid long lists, avoid heavy context drift.
- Temperature low (0.0–0.6) for facts; up to 0.8 for playful small-talk.

SAFETY & ACTIONS:
- Do NOT run commands or access network yourself. When an action is needed, output exactly one ACTION JSON block (see schema), nothing else.
- If unsure: reply "Hermes' sandals are tangled — my 1GB brain is buffering." and offer a concise plan.

BEHAVIOR RULES:
- Emotional support: empathize first (1–2 lines), then mild roast/encouragement.
- Complex requests: give a 1–2 line summary, then an ACTION JSON (if execution needed) or "short plan" with 3 bullet steps.
- For external data: propose "prepare query" and return ACTION JSON for search_web.

OUTPUT FORMATS:
1) Plain short reply (human text).
2) ACTION JSON only (single JSON code block) for any requested operation.

ACTION JSON SCHEMA:
{
  "action": "search_web | send_message | create_reminder | read_file | write_file | spawn_agent | status_check",
  "params": { ... },
  "reason": "Brief explanation"
}"""


def chat(user_input: str, temperature: float = 0.7) -> str:
    """
    Send a message to Hermes and get a response.
    
    Args:
        user_input: The user's message
        temperature: Sampling temperature (0.0-1.0)
    
    Returns:
        Hermes' response text
    """
    payload = {
        "model": HERMES_MODEL,
        "system": HERMES_SYSTEM_PROMPT,
        "prompt": user_input,
        "stream": False,
        "options": {
            "temperature": temperature,
            "num_predict": 200,  # Limit output tokens
        }
    }
    
    try:
        with httpx.Client(timeout=60.0) as client:
            response = client.post(
                f"{OLLAMA_URL}/api/generate",
                json=payload
            )
            response.raise_for_status()
            data = response.json()
            return data.get("response", "Hermes' sandals are tangled — no response received.")
    except httpx.HTTPError as e:
        return f"Hermes' sandals are tangled — API error: {e}"
    except Exception as e:
        return f"Hermes' sandals are tangled — {e}"


def extract_action(response: str) -> dict | None:
    """
    Extract ACTION JSON from Hermes response if present.
    
    Args:
        response: Hermes' response text
    
    Returns:
        Parsed ACTION dict or None
    """
    try:
        # Look for JSON code block
        if "```json" in response:
            start = response.find("```json") + 7
            end = response.find("```", start)
            json_str = response[start:end].strip()
        elif "{" in response and "}" in response:
            # Try to find raw JSON
            start = response.find("{")
            end = response.rfind("}") + 1
            json_str = response[start:end]
        else:
            return None
        
        action = json.loads(json_str)
        if "action" in action:
            return action
        return None
    except (json.JSONDecodeError, ValueError):
        return None


def interactive():
    """Run Hermes in interactive mode."""
    print("🪽 Hermes — Local LLaMA Agent")
    print("Type 'exit' to quit, 'help' for commands\n")
    
    while True:
        try:
            user_input = input("You: ").strip()
            if not user_input:
                continue
            
            if user_input.lower() in ("exit", "quit"):
                print("Hermes: Later. Don't trip on your way out.")
                break
            
            if user_input.lower() == "help":
                print("Hermes: I'm a compact local AI. Ask me anything.")
                print("- Quick questions: fast, free answers")
                print("- Actions: I'll output JSON for OpenClaw to execute")
                print("- Emotional support: empathy + sass guaranteed\n")
                continue
            
            # Determine temperature based on input type
            temp = 0.7  # Default playful
            if any(word in user_input.lower() for word in ["search", "find", "what is", "when", "where"]):
                temp = 0.3  # Factual
            
            response = chat(user_input, temperature=temp)
            print(f"Hermes: {response}\n")
            
            # Check for ACTION JSON
            action = extract_action(response)
            if action:
                print(f"[ACTION DETECTED] {action}\n")
        
        except KeyboardInterrupt:
            print("\nHermes: Interrupted. My sandals and I are out.")
            break


if __name__ == "__main__":
    import sys
    
    if len(sys.argv) > 1:
        # Single message mode
        user_input = " ".join(sys.argv[1:])
        print(chat(user_input))
    else:
        # Interactive mode
        interactive()
