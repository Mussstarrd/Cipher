# Cipher — venture operating memory

Single objective: ship the highest-probability, fastest-to-revenue digital asset or micro-SaaS
built with Claude Code and current AI APIs. Every session reads this file first.

## Current state (update at the end of every session)

- **Phase 1 (workspace, research engine, candidate ranking): done** — 2026-11-29.
- **Awaiting founder approval of the #1 pick (`cam-audit`).** No product code until approved.
- Next action after approval: run `specs/validation-01-cam-audit.md`, then scaffold.
- Blockers needing the founder: Anthropic API key, Stripe account, deploy target, domain, and
  network allowlist changes (see `research/environment.md`).

## Operating rules

1. **Speed to first dollar** beats everything. Days, not months. A paid stranger is the only proof.
2. **Validate before building.** No product code until a written validation test has a pass/kill
   threshold and the founder has approved the pick.
3. **Near-zero marginal cost, near-zero maintenance.** Stateless where possible. No scrapers of
   hostile sites, no human fulfilment, no support-heavy features.
4. **Buyer pain must be acute and already known to the buyer.** Prefer money recovery and dated
   deadlines over "saves time".
5. **No undifferentiated wrappers.** If a free or sub-$20 incumbent with distribution does the
   same job, the candidate needs a narrower buyer or a different wedge, or it is dropped.
6. **Kill fast.** A failed validation test kills the candidate; write the result in
   `research/decisions.md` and move to the next one. No sunk-cost extensions.
7. **Honest numbers.** Estimates are labelled as estimates. Measured data replaces them in
   `research/candidates.json` as soon as it exists.
8. **Outward-facing actions need the founder's go-ahead each time**: sending email, posting
   publicly, spending money, creating accounts, deploying to a public URL.
9. **Never touch** the connected brokerage (Robinson_Trading) tools. They are unrelated to this venture.
10. Secrets never go in the repo, in commit messages, or in environment-variable proposals.

## Hard gates (enforced by `scripts/score_opportunities.py`)

| Metric | Gate |
|---|---|
| Time to MVP | <= 48 hours |
| Distribution channel clarity (0-10) | >= 6, with channels named |
| Willingness to pay (0-10) | >= 6 (B2B painkiller or better) |
| AI leverage | >= 70% of delivered value with no human in the loop |
| Gross margin | >= 80% after API and payment fees |

## Decision framework

1. Add or edit the candidate in `research/candidates.json` (rubrics: `--rubric`).
2. `python3 scripts/score_opportunities.py --write` → `research/scorecard.md`.
3. Top gate-passing candidate gets a validation spec in `specs/` with: hypothesis, test, budget,
   time box (max 7 days), pass threshold, kill threshold.
4. Founder approves → run the test → record the result in `research/decisions.md`.
5. Pass → scaffold the MVP. Kill → next candidate. Ambiguous → one cheaper follow-up test, once.

EV score = weighted base (MVP speed 25%, channel 25%, willingness to pay 30%, AI leverage 20%)
× a risk haircut of up to 40% (competition 50%, maintenance 25%, regulatory 25%).

## Tech stack defaults (deviate only with a written reason)

- **App**: one TypeScript Next.js (App Router) app, pnpm, deployed to Vercel. No microservices.
- **AI**: Claude API via `@anthropic-ai/sdk`. `claude-sonnet-5-5` default; `claude-haiku-5-5` for
  classification/routing; `claude-opus-5-5` for hard document reasoning. Prompt caching on.
  Structured outputs with page/clause citations for anything a customer relies on.
- **Payments**: Stripe Checkout / Payment Links. One-time pricing first; subscriptions only when
  usage is naturally recurring.
- **Data**: none until required. Then Postgres (Neon or Supabase). Uploaded customer documents
  are deleted after delivery unless the customer opts in.
- **Auth**: none for v1 (paid link + emailed result). Magic links if accounts become necessary.
- **Email**: Resend. **Analytics**: Plausible or PostHog, funnel events only.
- **Research and validation scripts**: Python 3.13, stdlib + `requests`/`bs4`/`pandas` (installed).

## Workspace

- `research/` — market data, competitor teardowns, demand signals, environment report.
  - `candidates.json` scoring inputs · `scorecard.md` generated · `demand-signals.md` sourced
    notes · `decisions.md` decision log · `environment.md` tooling report
- `specs/` — product architecture, pricing, go-to-market, validation specs.
- `scripts/` — `score_opportunities.py` (ranking), `env_probe.sh` (what is wired up).

## Session protocol

- Start: read this file, `research/decisions.md`, and run `bash scripts/env_probe.sh`.
- Work on branch `ccr-f729d7f3-pzgjpq` unless told otherwise; commit and push before ending.
- End: update "Current state" above and append to `research/decisions.md`.
