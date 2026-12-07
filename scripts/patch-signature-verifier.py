#!/usr/bin/env python3
"""Patch the pinned upstream signature verifier to trust the owner's certificate fingerprint."""
from __future__ import annotations
import os
import re
import sys
from pathlib import Path

if len(sys.argv) != 2:
    raise SystemExit("usage: patch-signature-verifier.py path/to/verify-apk-signature.py")
fingerprint = os.environ.get("DSH_CERT_SHA256", "").strip().upper()
if not re.fullmatch(r"(?:[0-9A-F]{2}:){31}[0-9A-F]{2}", fingerprint):
    raise SystemExit("DSH_CERT_SHA256 must be a 32-byte SHA-256 fingerprint with colon separators")
path = Path(sys.argv[1])
source = path.read_text(encoding="utf-8")
source, count = re.subn(
    r"^TEAM_CERT_SHA256 = '[0-9A-Fa-f: ]+'$",
    f"TEAM_CERT_SHA256 = '{fingerprint}'",
    source,
    count=1,
    flags=re.MULTILINE,
)
if count != 1:
    raise SystemExit("Could not find exactly one pinned TEAM_CERT_SHA256 assignment in upstream verifier")
path.write_text(source, encoding="utf-8")
print("Signature verifier configured for the Lina1209 certificate fingerprint.")
