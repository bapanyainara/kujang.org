#!/usr/bin/env python3
"""Rewrite data-wa hrefs in index.html from js/config.js (the single source of truth)."""
from __future__ import annotations

import re
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent
CONFIG = ROOT / "js" / "config.js"
INDEX = ROOT / "index.html"

src = CONFIG.read_text(encoding="utf-8")
number = re.search(r'WA_NUMBER:\s*"(\d+)"', src)
text = re.search(r'WA_TEXT:\s*"([^"]*)"', src)
if not number or not text:
    raise SystemExit("Could not read WA_NUMBER / WA_TEXT from js/config.js")
url = f"https://wa.me/{number.group(1)}?text={quote(text.group(1))}"
html = INDEX.read_text(encoding="utf-8")
updated, n = re.subn(
    r'(data-wa\s+href=")[^"]*"',
    r"\1" + url + '"',
    html,
)
if n == 0:
    raise SystemExit("No data-wa href attributes found in index.html")
INDEX.write_text(updated, encoding="utf-8")
print(f"Updated {n} WhatsApp links -> {url}")
