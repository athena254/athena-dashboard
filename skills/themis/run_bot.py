#!/usr/bin/env python3
"""
THEMIS Bot Runner - Sets up path and runs the bot.
"""
import sys
from pathlib import Path

# Add themis package to path
THEMIS_PKG = Path(__file__).parent
sys.path.insert(0, str(THEMIS_PKG))

# Now import and run
from telegram_bot import main
import asyncio

if __name__ == "__main__":
    asyncio.run(main())
