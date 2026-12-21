---
name: cloudflare-deploy
description: >-
  Configure Cloudflare Workers bindings (KV, D1, R2, Assets, Images, env vars),
  update cloudflare.config.ts or vite.config.ts, preview locally, or deploy this
  vinext app. Use when asked to add bindings, change Worker settings, fix Workers
  build/runtime errors, preview, or deploy. Do not use for routine UI or React component edits.
---

# Cloudflare Workers & Vinext Config Workflow

## Key Files & Modes
- `cloudflare.config.ts` — `cf/config` (`defineConfig`, `defineWorker`, `bindings`) with two modes:
  - `mode === "dev"` → Worker `tiekmoi-dev`, domain `dev.tiekmoi.com`
  - default/production → Worker `tiekmoi`, domains `tiekmoi.com`, `www.tiekmoi.com`
- `vite.config.ts` — `vinext()` + `@cloudflare/vite-plugin` (`rsc` + `ssr` child env)
- `next.config.ts` — Next.js-compatible config consumed by `vinext`
- `.github/workflows/{ci,deploy-dev,deploy-production}.yml` — CI/CD pipelines

## Gotchas
- Never load `cloudflare.config.ts` directly with `bun -e` (`cf/config` requires Node 22+; run via `bun run ...` / `bunx cf ...`).
- Custom Domains (`tiekmoi.com`, `www.tiekmoi.com`, `dev.tiekmoi.com`) fail with Cloudflare `[code: 100117]` if externally managed `A`, `AAAA`, or `CNAME` DNS records exist on those hostnames. Delete only conflicting `A`/`AAAA`/`CNAME` records and preserve `TXT`/`MX`.
- `.cloudflare/types/index.d.ts` shadows DOM `ParentNode.append` with `HTMLRewriter`'s `Element.append` — use `appendChild` in client DOM code.

## Steps
1. Ask the user before adding bindings, changing `cloudflare.config.ts` / `vite.config.ts`, deploying manually, or promoting `dev` → `main`.
2. Keep `entrypoint: "vinext/server/fetch-handler"` and `runWorkerFirst` static exclusions intact unless explicitly changing asset routing.
3. Regenerate Worker types and run the full check suite after any config/binding change:
   ```bash
   bun run typecheck
   bun run check
   bun run start
   ```
4. Normal deployments go through GitHub Actions (PR → `dev` preview via `vinext-cloudflare previews deploy --mode dev`; merge to `dev` → `tiekmoi-dev`; PR `dev` → `main` merge commit → progressive 10% → smoke → 100% rollout on `tiekmoi`).
5. Run manual deploys or rollbacks only when explicitly requested:
   ```bash
   bun run deploy:preview   # preview under tiekmoi-dev
   bun run deploy:dev       # tiekmoi-dev (dev.tiekmoi.com)
   bun run deploy           # tiekmoi (tiekmoi.com + www.tiekmoi.com)
   ```
   Production rollback: trigger `Deploy Production` (`workflow_dispatch`) with `rollback_version_id` or run `bunx cf workers deployments create --worker tiekmoi --strategy percentage --versions '[{"version_id":"<id>","percentage":100}]'`.
