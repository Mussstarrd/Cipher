#!/usr/bin/env python3
"""Score and rank candidate opportunities against the venture's hard metrics.

Usage:
    python3 scripts/score_opportunities.py                 # rank research/candidates.json
    python3 scripts/score_opportunities.py --write         # also write research/scorecard.md
    python3 scripts/score_opportunities.py --rubric        # print the scoring rubrics
    python3 scripts/score_opportunities.py --file other.json --json

Stdlib only. Inputs are estimates until validation data replaces them; the
script's job is to make the comparison explicit and repeatable, not to be an oracle.
"""
from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_FILE = ROOT / "research" / "candidates.json"
SCORECARD = ROOT / "research" / "scorecard.md"

TARGET_REVENUE = 1000

# Hard gates: a candidate failing any of these is not built, whatever its score.
GATES = {
    "mvp_hours": ("<=", 48),
    "channel_clarity": (">=", 6),
    "willingness_to_pay": (">=", 6),
    "ai_leverage_pct": (">=", 70),
    "gross_margin_pct": (">=", 80),
}

WEIGHTS = {"mvp": 0.25, "channel": 0.25, "wtp": 0.30, "ai": 0.20}
# Risk factors (0-10, higher = worse) shave up to MAX_RISK_HAIRCUT off the base score.
RISK_WEIGHTS = {"competition": 0.5, "maintenance": 0.25, "regulatory_risk": 0.25}
MAX_RISK_HAIRCUT = 0.4

RUBRIC = """\
mvp_hours            Honest hours to a version a stranger can pay for. Gate: <= 48.
channel_clarity 0-10 10 = named channel, buyers reachable this week, intent measurable
                     7  = named communities/keywords, reach unproven
                     4  = "content marketing" / "SEO eventually"
                     0  = no idea where buyers are.            Gate: >= 6.
willingness_to_pay   10 = B2B, recovers money or meets a dated legal deadline
   0-10              8  = B2B painkiller, budget already exists
                     5  = B2B vitamin / prosumer painkiller
                     2  = B2C vitamin.                         Gate: >= 6.
ai_leverage_pct      % of the delivered value produced with no human in the loop. Gate: >= 70.
gross_margin_pct     After API + payment fees.                 Gate: >= 80.
competition 0-10     10 = free or <$20 incumbents with distribution; 0 = nobody serves this buyer.
maintenance 0-10     10 = breaks weekly (scrapers, shifting rules); 0 = stateless, set-and-forget.
regulatory_risk 0-10 10 = licensed activity / advice liability; 0 = none.
weekly_qualified_reach, conv_pct
                     ASSUMPTIONS for the days-to-$1k estimate. Replace with measured data.
"""


def mvp_score(hours: float) -> float:
    if hours <= 24:
        return 10
    if hours <= 48:
        return 10 - 2 * (hours - 24) / 24  # 10 -> 8
    if hours <= 168:
        return max(1, 8 - 7 * (hours - 48) / 120)
    return 1


def gate_failures(c: dict) -> list[str]:
    fails = []
    for field, (op, limit) in GATES.items():
        v = c[field]
        ok = v <= limit if op == "<=" else v >= limit
        if not ok:
            fails.append(f"{field}={v} (need {op} {limit})")
    return fails


def score(c: dict) -> dict:
    base = (
        WEIGHTS["mvp"] * mvp_score(c["mvp_hours"])
        + WEIGHTS["channel"] * c["channel_clarity"]
        + WEIGHTS["wtp"] * c["willingness_to_pay"]
        + WEIGHTS["ai"] * c["ai_leverage_pct"] / 10
    )
    risk = sum(w * c[k] for k, w in RISK_WEIGHTS.items()) / 10  # 0..1
    ev = base * (1 - MAX_RISK_HAIRCUT * risk)

    sales_needed = math.ceil(TARGET_REVENUE / c["price_usd"])
    sales_per_day = c["weekly_qualified_reach"] / 7 * c["conv_pct"] / 100
    days = c["mvp_hours"] / 24 + (sales_needed / sales_per_day if sales_per_day else math.inf)
    return {
        "id": c["id"],
        "name": c["name"],
        "base": round(base, 2),
        "risk": round(risk, 2),
        "ev_score": round(ev, 2),
        "sales_to_1k": sales_needed,
        "est_days_to_1k": round(days, 1),
        "gate_failures": gate_failures(c),
    }


def rank(candidates: list[dict]) -> list[dict]:
    rows = [score(c) for c in candidates]
    # Gate-passers first, then EV score, then speed to $1k.
    rows.sort(key=lambda r: (bool(r["gate_failures"]), -r["ev_score"], r["est_days_to_1k"]))
    return rows


def to_markdown(rows: list[dict]) -> str:
    out = [
        "| # | Candidate | EV score | Base | Risk | Sales to $1k | Est. days to $1k | Gates |",
        "|---|-----------|---------:|-----:|-----:|-------------:|-----------------:|-------|",
    ]
    for i, r in enumerate(rows, 1):
        gates = "pass" if not r["gate_failures"] else "FAIL: " + "; ".join(r["gate_failures"])
        out.append(
            f"| {i} | {r['name']} (`{r['id']}`) | {r['ev_score']:.2f} | {r['base']:.2f} | "
            f"{r['risk']:.2f} | {r['sales_to_1k']} | {r['est_days_to_1k']:.0f} | {gates} |"
        )
    return "\n".join(out)


REQUIRED = [
    "id", "name", "price_usd", "gross_margin_pct", "mvp_hours", "channel_clarity",
    "willingness_to_pay", "ai_leverage_pct", "competition", "maintenance",
    "regulatory_risk", "weekly_qualified_reach", "conv_pct",
]


def load(path: Path) -> list[dict]:
    data = json.loads(path.read_text())
    cands = data["candidates"] if isinstance(data, dict) else data
    for c in cands:
        missing = [k for k in REQUIRED if k not in c]
        if missing:
            sys.exit(f"candidate {c.get('id', '?')} is missing fields: {', '.join(missing)}")
    return cands


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--file", type=Path, default=DEFAULT_FILE)
    ap.add_argument("--json", action="store_true", help="emit JSON instead of a table")
    ap.add_argument("--write", action="store_true", help=f"write {SCORECARD.relative_to(ROOT)}")
    ap.add_argument("--rubric", action="store_true")
    args = ap.parse_args()

    if args.rubric:
        print(RUBRIC)
        return

    rows = rank(load(args.file))
    if args.json:
        print(json.dumps(rows, indent=2))
    else:
        print(to_markdown(rows))
    if args.write:
        SCORECARD.write_text(
            "# Opportunity scorecard\n\n"
            "Generated by `python3 scripts/score_opportunities.py --write` from "
            f"`{args.file.name}`. Do not edit by hand.\n\n"
            "Days-to-$1k uses assumed reach and conversion; treat it as ordering, not a forecast.\n\n"
            + to_markdown(rows) + "\n"
        )


if __name__ == "__main__":
    main()
