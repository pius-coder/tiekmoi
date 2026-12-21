# app/AGENTS.md

Scoped rules for `app/` (Vinext App Router on Cloudflare Workers).

- Server Components are default; add `"use client"` only when using React hooks, event handlers, or browser APIs.
- Route Handlers (`app/api/**/route.ts`) run on `workerd`: use Web APIs (`Request`, `Response`, `fetch`, `crypto.subtle`), not Node-only APIs or native addons.
- Use `next/navigation` for routing; avoid manual raw URL mutation in middleware.
- Use `@/*` imports for internal modules.
- Verify any `"use cache"` / PPR / ISR behavior against `npm run build` and `npm run start` (partial support in `vinext`).
- Images use `@vinext/cloudflare` request-time optimizer (`IMAGES` binding); do not introduce `sharp`.
