# Environment report — 2026-11-29

Re-run with `bash scripts/env_probe.sh`. Cloud container: 4 vCPU, 15 GB RAM, Linux, ephemeral.

## Wired up

| Area | What we have |
|---|---|
| Runtimes | Python 3.13.18, Node 22.23.5, Bun 1.4.4, Rust/Cargo 1.97, Go |
| Package managers | pnpm 10.28, npm 10.9, uv 0.11, pip 24 |
| Python libs | requests, bs4, lxml, pandas, pyyaml |
| Tooling | git, gh (search only), Docker 29.9, psql 16 client, ffmpeg, pandoc, jq, gcloud/bq |
| Browser | Chromium + Playwright (Node) preinstalled — screenshots, E2E tests |
| GitHub | MCP tools, scoped to `mussstarrd/cipher` |
| Connectors | Gmail, Google Calendar, Google Drive, Claude Docs (outreach drafts, shared docs) |
| Research | In-session web search works; page fetch via sub-agent |
| Reachable hosts | api.anthropic.com, api.github.com, package registries |

Also connected but out of scope: a brokerage connector (Robinson_Trading). Not used by this venture.

## Missing — needed before a product can take money

| Need | Why | Who |
|---|---|---|
| Anthropic API key | The product's core engine. Host is reachable, no key is set | Founder |
| Stripe account + key | Payment links / checkout. `api.stripe.com` is blocked and no CLI | Founder |
| Deploy target (Vercel or Cloudflare) + token | Public URL. Both API hosts blocked, no CLI | Founder |
| Domain | Landing page credibility | Founder |
| Resend (or similar) key | Deliver results by email | Founder |
| Network allowlist | Scripts cannot reach reddit.com, hn.algolia.com, sec.gov, api.sam.gov, api.stripe.com, api.vercel.com, api.cloudflare.com, api.resend.com | Founder approves; Claude can propose the change |

Not needed yet: database, auth provider, OpenAI key, sqlite3.

## Consequence for research scripts

Automated scraping of Reddit/HN/SEC from `scripts/` is blocked by the network policy today.
Demand research runs through in-session web search until the allowlist is widened.
