#!/usr/bin/env python3
"""Remove the De'Longhi year-end promotion (valid until 31.12.26).

Run from the repo root on/after 2027-01-01. Touches only
src/data/products-data.json: the promo feature line, the promo block at the
top of longDescription, and the promoImage field. Safe to run twice.
"""
import json
import re

P = "src/data/products-data.json"
raw = open(P, encoding="utf-8").read()
data = json.loads(raw)
changed = 0
for m in data["coffeeMachines"]:
    before = json.dumps(m, ensure_ascii=False)
    m["features"] = [f for f in m.get("features", []) if not f.startswith("מבצע סופשנה")]
    ld = m.get("longDescription", "")
    if ld.startswith("מבצע סופשנה"):
        m["longDescription"] = re.split(r"\n\s*\n", ld, maxsplit=1)[1].lstrip()
    m.pop("promoImage", None)
    changed += json.dumps(m, ensure_ascii=False) != before
out = json.dumps(data, ensure_ascii=False, indent=2) + ("\n" if raw.endswith("\n") else "")
left = [w for w in ("מבצע סופשנה", "GOLF&CO", "31.12.26", "promoImage") if w in out]
if left:
    raise SystemExit(f"promo text still present: {left}")
open(P, "w", encoding="utf-8").write(out)
print(f"machines changed: {changed}")
