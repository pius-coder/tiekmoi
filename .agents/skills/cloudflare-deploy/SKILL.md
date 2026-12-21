---
name: cloudflare-deploy
description: >-
  Configure Cloudflare Workers bindings (KV, D1, R2, Assets, Images, env vars),
  update cloudflare.config.ts or vite.config.ts, preview locally, or deploy this
  vinext app. Use when asked to add bindings, change Worker settings, fix Workers
  build/runtime errors, preview, or deploy. Do not use for routine UI or React component edits.
---

# Cloudflare Workers & Vinext Config Workflow

## Key Files
- `cloudflare.config.ts` — `cf/config` (`defineConfig`, `defineWorker`, `bindings`)
- `vite.config.ts` — `vinext()` + `@cloudflare/vite-plugin` (`rsc` + `ssr` child env)
- `next.config.ts` — Next.js-compatible config consumed by `vinext`

## Steps
1. Ask user before adding new bindings, changing `cloudflare.config.ts` / `vite.config.ts`, or deploying.
2. Keep `entrypoint: "vinext/server/fetch-handler"` and `runWorkerFirst` static exclusions intact unless explicitly changing asset routing.
3. Regenerate Worker types after any binding or config change:
   ```bash
   bunx cf workers types
   ```
4. Verify build and local Worker preview:
   ```bash
   bunx tsc --noEmit
   bun run build
   bun run start
   ```
5. Deploy only when explicitly requested by the user:
   ```bash
   bun run deploy
   ```
