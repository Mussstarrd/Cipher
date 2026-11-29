# Validation test 01 — CAM reconciliation overcharge audit

Status: **proposed, awaiting founder approval.** Time box: 7 days. Cash budget: ~$150–200.

## Hypothesis

Small commercial tenants who receive a CAM / operating-expense reconciliation bill will upload
their lease and statement for a free overcharge scan, and at least some will pay $199 for the
clause-cited findings report and dispute letter, because contingency auditors (30–50% of
recovery) will not take accounts their size.

## Two things must both be true

### A. The engine works (days 1–2, no customers needed)

- Build a test set of 10 lease + reconciliation pairs: real commercial leases from public
  filings, with reconciliation statements written to contain known, seeded errors (management
  fee on the wrong base, excluded cost included, cap exceeded, wrong pro-rata share, arithmetic,
  gross-up) plus 2 clean statements.
- Run the audit prompt chain and grade it.
- **Pass**: finds >= 80% of seeded errors, every finding cites a clause that actually exists in
  the lease, and neither clean statement gets a confident false finding.
- **Kill**: < 60% recall or any fabricated clause citation that survives a verification pass.

### B. Strangers want it (days 2–7)

- One landing page: headline on the true-up bill, upload box for the free scan, $199 Stripe
  Payment Link to unlock the full report. Results fulfilled by running the engine in-session
  for the test (concierge), delivered by email within 24h.
- Traffic, three sources, tracked separately:
  1. ~$150 Google Ads, exact-match on dispute/audit intent keywords.
  2. 30 direct messages to multi-unit franchisees, dental and restaurant owners.
  3. Two posts in owner communities, written as useful guides with the tool linked.
- **Pass**: >= 3 strangers upload real documents AND >= 1 pays $199 within 7 days.
- **Kill**: 300+ qualified visitors with < 2% upload rate, or 5+ free scans with real findings
  and zero payments.
- **Ambiguous** (uploads but no pay): one follow-up test at $99, or pay-on-recovery at 15%. Once.

## What it costs to learn this

About 12 build hours, $150–200 in ads, and Claude API usage under $20.

## Known risks

- Latent pain outside Feb–Apr, when most reconciliations arrive. The test runs on prior-year
  statements still inside the audit window; a weak result in December is not a clean kill.
- Advice liability. The output is a findings report and a draft letter, not legal advice; the
  page and report say so.
- Document privacy. Uploads are deleted after delivery.

## Needed from the founder to start

Approval of the pick, Anthropic API key, Stripe account, a domain and deploy target, the ad
budget, and a go-ahead for each outbound message batch and public post.
