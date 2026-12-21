---
name: vinext-feature
description: >-
  Build or modify pages, layouts, React Server Components, Client Components, or API
  route handlers in this vinext App Router project. Use when asked to create a page,
  add an API endpoint, build a UI feature, or update routes under app/. Do not use
  for Cloudflare Worker bindings, deployment config, or skill/rule management.
---

# Vinext Feature Workflow

## Rules
1. Follow `app/AGENTS.md` (Server Components by default; `"use client"` only for hooks/events/browser APIs).
2. Keep server/API code Cloudflare Workers (`workerd`) compatible: Web Fetch/Crypto APIs only, no native Node binaries, no per-request module globals.
3. Import internal modules with `@/*`.

## Steps
1. Check `.agents/memory/decisions.md` if the feature introduces new architecture or dependencies.
2. Implement route/component under `app/` (`page.tsx`, `layout.tsx`, or `app/api/<route>/route.ts`).
3. Verify before finishing:
   ```bash
   bunx cf workers types
   bunx tsc --noEmit
   bun run build
   ```
4. If new env bindings are required, invoke the `cloudflare-deploy` skill instead of editing `cloudflare.config.ts` ad hoc.
