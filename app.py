"""Vercel Flask entry point. Local development uses ai-engine/app.py."""
import os
import sys
from pathlib import Path
from importlib import import_module

os.environ["NEXSKILL_HOSTED"] = "1"
sys.path.insert(0, str(Path(__file__).parent / "ai-engine"))
app = import_module("ai-engine.app").app
