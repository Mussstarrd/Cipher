#!/usr/bin/env bash
# Report what this session has wired up: CLIs, key NAMES (never values), and host reachability.
# Usage: bash scripts/env_probe.sh
echo "== CLIs =="
for c in python3 node npm pnpm bun uv git gh docker psql sqlite3 stripe vercel wrangler flyctl supabase gcloud; do
  if command -v "$c" >/dev/null; then echo "ok       $c"; else echo "MISSING  $c"; fi
done
echo "== Keys present (names only) =="
for k in ANTHROPIC_API_KEY OPENAI_API_KEY STRIPE_SECRET_KEY RESEND_API_KEY VERCEL_TOKEN CLOUDFLARE_API_TOKEN DATABASE_URL; do
  if [ -n "${!k}" ]; then echo "set      $k"; else echo "unset    $k"; fi
done
echo "== Outbound hosts =="
for h in api.anthropic.com api.stripe.com api.github.com hn.algolia.com www.reddit.com www.sec.gov api.sam.gov api.vercel.com api.cloudflare.com api.resend.com; do
  code=$(curl -s -o /dev/null -m 10 -w '%{http_code}' "https://$h/" 2>/dev/null)
  if [ "$code" = "000" ]; then echo "blocked  $h"; else echo "reach    $h ($code)"; fi
done
