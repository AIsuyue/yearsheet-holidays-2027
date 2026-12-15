#!/usr/bin/env python3
"""Zero-dependency example: inspect dual-country 2027 holiday overlap."""
import json
import sys
from pathlib import Path

DATA_DIR = Path(__file__).resolve().parent.parent / "data" / "2027"


def load_country(cc: str) -> dict:
    path = DATA_DIR / f"{cc.lower()}.json"
    if not path.exists():
        raise SystemExit(f"Unknown country code: {cc}")
    return json.loads(path.read_text(encoding="utf-8"))


def main() -> None:
    c1 = sys.argv[1] if len(sys.argv) > 1 else "US"
    c2 = sys.argv[2] if len(sys.argv) > 2 else "GB"
    d1, d2 = load_country(c1), load_country(c2)

    m1 = {h["date"]: h["name"] for h in d1["holidays"]}
    m2 = {h["date"]: h["name"] for h in d2["holidays"]}
    overlap = sorted(set(m1) & set(m2))

    print(f"{d1['code']} ({len(m1)} holidays) vs {d2['code']} ({len(m2)} holidays)")
    print(f"Shared dates ({len(overlap)}):")
    for dt in overlap:
        print(f"  {dt}: {m1[dt]} / {m2[dt]}")


if __name__ == "__main__":
    main()
