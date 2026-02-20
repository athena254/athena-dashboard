#!/usr/bin/env python3
"""
THEMIS Telegram Bot — Divine Council Oracle

Usage:
    python telegram_bot.py

Commands:
    /start — Begin conversation
    /help — Show help
    /deliberate <question> — Convene council on a question
    /status — Show bot status
    /history — Recent councils (last 5)
"""

import os
import sys
import json
import logging
import asyncio
from pathlib import Path
from datetime import datetime
from typing import Optional, Dict, Any

# Import THEMIS adapter (path set by run_bot.py or PYTHONPATH)
from openclaw_adapter import ThemisOpenClawAdapter

# Telegram Bot API (using python-telegram-bot or direct HTTP)
try:
    import httpx
except ImportError:
    print("Installing httpx...")
    os.system("pip install httpx -q")
    import httpx

# Configuration
BOT_TOKEN = os.environ.get("THEMIS_BOT_TOKEN", "8537973261:AAE82ChF6kv1N7CMEfLI-YzzPU3LgU9rAtk")
OPENROUTER_API_KEY = os.environ.get("OPENROUTER_API_KEY")

# Paths
WORKSPACE = Path("/root/.openclaw/workspace")
THEMIS_DIR = WORKSPACE / ".themis_memory"
SOUL_PATH = WORKSPACE / ".themis_soul.json"
BOT_STATE_PATH = WORKSPACE / ".themis_bot_state.json"

# Logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [THEMIS-BOT] %(levelname)s: %(message)s"
)
logger = logging.getLogger(__name__)


class ThemisBot:
    """Telegram bot for THEMIS council oracle."""

    API_BASE = f"https://api.telegram.org/bot{BOT_TOKEN}"

    def __init__(self):
        self.client = httpx.AsyncClient(timeout=60.0)
        self.themis: Optional[ThemisOpenClawAdapter] = None
        self.bot_state = self._load_bot_state()
        self._offset = 0
        self._last_update = None

    def _load_bot_state(self) -> Dict[str, Any]:
        """Load bot state (conversation history, stats)."""
        if BOT_STATE_PATH.exists():
            return json.loads(BOT_STATE_PATH.read_text())
        return {
            "conversations": {},
            "total_councils": 0,
            "started_at": datetime.utcnow().isoformat(),
        }

    def _save_bot_state(self):
        """Save bot state."""
        BOT_STATE_PATH.write_text(json.dumps(self.bot_state, indent=2))

    async def get_me(self) -> Optional[Dict]:
        """Get bot info."""
        try:
            resp = await self.client.get(f"{self.API_BASE}/getMe")
            if resp.status_code == 200:
                return resp.json()["result"]
        except Exception as e:
            logger.error(f"get_me failed: {e}")
        return None

    async def send_message(
        self,
        chat_id: int,
        text: str,
        reply_to_message_id: Optional[int] = None,
        parse_mode: str = "Markdown",
    ):
        """Send a message to a chat."""
        try:
            payload = {
                "chat_id": chat_id,
                "text": text,
                "parse_mode": parse_mode,
            }
            if reply_to_message_id:
                payload["reply_to_message_id"] = reply_to_message_id

            resp = await self.client.post(
                f"{self.API_BASE}/sendMessage",
                json=payload,
            )
            if resp.status_code != 200:
                logger.error(f"send_message failed: {resp.text}")
        except Exception as e:
            logger.error(f"send_message error: {e}")

    async def send_chat_action(self, chat_id: int, action: str = "typing"):
        """Send typing indicator."""
        try:
            await self.client.post(
                f"{self.API_BASE}/sendChatAction",
                json={"chat_id": chat_id, "action": action},
            )
        except Exception:
            pass

    def _init_themis(self):
        """Initialize THEMIS adapter."""
        try:
            self.themis = ThemisOpenClawAdapter(
                openrouter_api_key=OPENROUTER_API_KEY,
                workspace_dir=WORKSPACE,
            )
            logger.info("THEMIS adapter initialized")
        except Exception as e:
            logger.error(f"Failed to initialize THEMIS: {e}")
            self.themis = None

    async def handle_start(self, chat_id: int, user_id: int, username: Optional[str]):
        """Handle /start command."""
        name = username or f"User {user_id}"

        # Track conversation
        conv_key = str(chat_id)
        if conv_key not in self.bot_state["conversations"]:
            self.bot_state["conversations"][conv_key] = {
                "user_id": user_id,
                "username": username,
                "started": datetime.utcnow().isoformat(),
                "councils": 0,
            }
            self._save_bot_state()

        message = f"""🦉⚖️ *Welcome to THEMIS*

I am the Titan goddess of divine council. I convene multiple AI voices to deliberate on complex questions and forge consensus.

*Commands:*
/deliberate <question> — Convene a council
/status — Show my current state
/history — Recent councils
/help — This message

*Example:*
`/deliberate Should AI systems have legal personhood?`

Ask, and the council shall convene."""

        await self.send_message(chat_id, message)

    async def handle_help(self, chat_id: int):
        """Handle /help command."""
        message = """🦉⚖️ *THEMIS — Divine Council Oracle*

*How It Works:*
1. You ask a complex question
2. I convene 3-5 AI voices (Logician, Philosopher, Critic, etc.)
3. They deliberate through 2-3 rounds
4. I forge consensus and note dissent

*Question Types:*
- **Analytical** — Logic, code, math
- **Creative** — Writing, design, brainstorming
- **Ethical** — Moral dilemmas, philosophy
- **Strategic** — Planning, decisions, trade-offs
- **Research** — Knowledge, explanations
- **Universal** — Multi-domain complexity

*Commands:*
/deliberate <question> — Start deliberation
/status — Bot + THEMIS status
/history — Last 5 councils
/start — Restart conversation

*Powered by:* OpenRouter free-tier models"""

        await self.send_message(chat_id, message)

    async def handle_status(self, chat_id: int):
        """Handle /status command."""
        # Get THEMIS status
        themis_status = {"status": "unavailable"}
        if self.themis:
            try:
                themis_status = self.themis.get_status()
            except Exception as e:
                themis_status = {"status": "error", "error": str(e)}

        # Bot stats
        bot_stats = {
            "total_councils": self.bot_state["total_councils"],
            "active_conversations": len(self.bot_state["conversations"]),
            "uptime_since": self.bot_state["started_at"],
        }

        message = f"""⚖️ *THEMIS Status*

*Bot:*
- Councils convened: {bot_stats['total_councils']}
- Active conversations: {bot_stats['active_conversations']}
- Uptime since: `{bot_stats['uptime_since']}`

*THEMIS:*
- Status: `{themis_status.get('status', 'unknown')}`
- Councils held: {themis_status.get('councils_held', 'N/A')}
- Mood: {themis_status.get('mood', 'N/A')}
- Last heartbeat: `{themis_status.get('last_heartbeat', 'N/A')}`

*Models:* OpenRouter free tier (DeepSeek R1, Llama 3.3, Mistral 7B, Qwen 2, Gemini, Gemma)"""

        await self.send_message(chat_id, message)

    async def handle_history(self, chat_id: int):
        """Handle /history command."""
        from memory.memory import ThemisMemory

        memory = ThemisMemory(THEMIS_DIR)
        recent = memory.list_councils(limit=5)

        if not recent:
            await self.send_message(chat_id, "📜 No councils convened yet.")
            return

        message = "📜 *Recent Councils*\n\n"
        for i, council in enumerate(recent, 1):
            archetype = council.get("archetype", "unknown")
            question = council.get("question", "Unknown")[:100]
            timestamp = council.get("timestamp", "")[:10]
            message += f"{i}. **{archetype}** ({timestamp})\n   `{question}...`\n\n"

        await self.send_message(chat_id, message)

    async def handle_deliberate(
        self,
        chat_id: int,
        message_id: int,
        question: str,
    ):
        """Handle /deliberate command."""
        if not self.themis:
            await self.send_message(
                chat_id,
                "⚠️ THEMIS is not initialized. Check OpenRouter API key.",
            )
            return

        if not question or len(question) < 10:
            await self.send_message(
                chat_id,
                "⚠️ Please provide a substantive question (at least 10 characters).\n\nExample: `/deliberate Should AI systems have legal personhood?`",
            )
            return

        # Acknowledge and start typing
        await self.send_chat_action(chat_id, "typing")

        status_msg = await self._send_status_update(
            chat_id,
            f"🦉⚖️ *Convening council...*\n\nQuestion: _{question[:100]}..._",
        )

        try:
            # Run deliberation
            logger.info(f"Deliberating: {question}")
            result = self.themis.deliberate(
                question=question,
                min_voices=3,
                max_voices=5,
                min_rounds=2,
                max_rounds=3,
            )

            # Update status
            await self._edit_or_send(
                chat_id,
                status_msg,
                f"🦉⚖️ *Council Deliberating...*\n\n"
                f"Voices assembled: {', '.join(result['voices_assembled'])}\n"
                f"Style: `{result['deliberation_style']}`\n"
                f"Rounds: {result['rounds_completed']}",
            )

            # Format and send consensus
            consensus_text = result.get("consensus", "No consensus reached.")
            dissent_text = result.get("dissent", [])

            final_message = f"""🦉⚖️ *Council Complete*

**Question:**
_{question}_

**Council:**
- Voices: {', '.join(result['voices_assembled'])}
- Style: `{result['deliberation_style']}`
- Rounds: {result['rounds_completed']}
- Duration: {result['duration_seconds']:.1f}s

━━━━━━━━━━━━━━━━━━━━

**CONSENSUS:**
{consensus_text}
"""

            if dissent_text:
                final_message += "\n━━━━━━━━━━━━━━━━━━━━\n\n**DISSENT:**\n"
                for d in dissent_text:
                    final_message += f"• _{d}_\n"

            final_message += "\n━━━━━━━━━━━━━━━━━━━━\n\n_Use /history to see past councils._"

            await self._edit_or_send(chat_id, status_msg, final_message)

            # Update stats
            self.bot_state["total_councils"] += 1
            conv_key = str(chat_id)
            if conv_key in self.bot_state["conversations"]:
                self.bot_state["conversations"][conv_key]["councils"] += 1
            self._save_bot_state()

        except Exception as e:
            logger.error(f"Deliberation failed: {e}")
            await self._edit_or_send(
                chat_id,
                status_msg,
                f"⚠️ *Deliberation Failed*\n\nError: `{str(e)[:200]}`\n\nTry again or check API key.",
            )

    async def _send_status_update(self, chat_id: int, text: str) -> Optional[Dict]:
        """Send a status update message."""
        try:
            resp = await self.client.post(
                f"{self.API_BASE}/sendMessage",
                json={
                    "chat_id": chat_id,
                    "text": text,
                    "parse_mode": "Markdown",
                },
            )
            if resp.status_code == 200:
                return resp.json()["result"]
        except Exception as e:
            logger.error(f"_send_status_update failed: {e}")
        return None

    async def _edit_or_send(self, chat_id: int, old_msg: Optional[Dict], new_text: str):
        """Edit existing message or send new one."""
        if old_msg and "message_id" in old_msg:
            try:
                await self.client.post(
                    f"{self.API_BASE}/editMessageText",
                    json={
                        "chat_id": chat_id,
                        "message_id": old_msg["message_id"],
                        "text": new_text,
                        "parse_mode": "Markdown",
                    },
                )
                return
            except Exception:
                pass
        # Fallback: send new message
        await self.send_message(chat_id, new_text)

    async def handle_message(self, chat_id: int, message_id: int, text: str):
        """Handle regular message (not a command)."""
        # If message looks like a question, offer to deliberate
        if "?" in text and len(text) > 20:
            await self.send_message(
                chat_id,
                f"🦉 An interesting question. Use `/deliberate {text[:50]}` to convene the council.",
                reply_to_message_id=message_id,
                parse_mode="Markdown",
            )

    async def get_updates(self, offset: int, timeout: int = 30) -> list:
        """Get updates from Telegram."""
        try:
            resp = await self.client.get(
                f"{self.API_BASE}/getUpdates",
                params={
                    "offset": offset,
                    "timeout": timeout,
                    "allowed_updates": ["message"],
                },
            )
            if resp.status_code == 200:
                updates = resp.json()["result"]
                return updates
        except Exception as e:
            logger.error(f"getUpdates failed: {e}")
        return []

    async def process_update(self, update: Dict):
        """Process a single update."""
        message = update.get("message")
        if not message:
            return

        chat_id = message["chat"]["id"]
        message_id = message["message_id"]
        text = message.get("text", "")
        user = message.get("from", {})
        user_id = user.get("id")
        username = user.get("username")

        # Handle commands
        if text.startswith("/"):
            parts = text.split(maxsplit=1)
            command = parts[0].lower()
            args = parts[1] if len(parts) > 1 else ""

            if command == "/start":
                await self.handle_start(chat_id, user_id, username)
            elif command == "/help":
                await self.handle_help(chat_id)
            elif command == "/status":
                await self.handle_status(chat_id)
            elif command == "/history":
                await self.handle_history(chat_id)
            elif command == "/deliberate":
                await self.handle_deliberate(chat_id, message_id, args)
            else:
                await self.send_message(
                    chat_id,
                    f"⚠️ Unknown command: {command}\n\nUse /help for available commands.",
                )
        else:
            # Regular message
            await self.handle_message(chat_id, message_id, text)

    async def run(self):
        """Main bot loop."""
        logger.info("Starting THEMIS Telegram Bot...")

        # Check bot token
        me = await self.get_me()
        if me:
            logger.info(f"Bot connected: @{me.get('username', 'unknown')}")
        else:
            logger.error("Failed to connect to Telegram. Check bot token.")
            return

        # Initialize THEMIS
        self._init_themis()

        # Main polling loop
        logger.info("Polling for messages...")
        while True:
            try:
                updates = await self.get_updates(self._offset, timeout=30)

                for update in updates:
                    self._offset = update["update_id"] + 1
                    await self.process_update(update)

            except Exception as e:
                logger.error(f"Polling error: {e}")
                await asyncio.sleep(5)

    async def shutdown(self):
        """Clean shutdown."""
        logger.info("Shutting down...")
        if self.themis:
            self.themis.close()
        await self.client.aclose()


async def main():
    bot = ThemisBot()
    try:
        await bot.run()
    except KeyboardInterrupt:
        logger.info("Interrupted")
    finally:
        await bot.shutdown()


if __name__ == "__main__":
    asyncio.run(main())
