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
1. Follow `app/AGENTS.md` (Server Components by default; `"use client"` only for hooks/events/browser APIs; keep `cva` style helpers outside `"use client"`).
2. Follow `src/components/ui/AGENTS.md` for any UI work (Base UI only, Ndop rules, React 19 `useSyncExternalStore`, `appendChild` over `Element.append`).
3. Keep server/API code Cloudflare Workers (`workerd`) compatible: Web Fetch/Crypto APIs only, no native Node binaries, no per-request module globals.
4. Import internal modules with `@/*`. Create new `@/*` modules on disk *before* saving importers while `bun run dev` is running (avoids `vinext` RSC extensionless-ID cache bug).

5. Route files only in `app/`; everything else in `src/` (D-044). A visual redesign needs 2–3 rendered variants and the owner's choice first (D-032).

## Steps
1. Read `docs/agents/README.md`, `.agents/memory/decisions.md` and the relevant doc in `docs/architecture/` before coding.
2. Create a short branch off an up-to-date `origin/dev` (never push directly to `dev` or `main`).
3. Implement thin routes under `app/`, feature modules under `src/features/`, and product-agnostic primitives under `src/components/ui/` with Vitest tests.
4. Run the full verification suite before opening a PR into `dev`:
   ```bash
   bun run check
   bun audit --audit-level=high
   ```
5. For UI routes, visually inspect rendered output at mobile (`375×812`) and desktop (`1440×900`) in both light and dark themes (e.g. via `bun run start`).
6. Open a Conventional Commit PR targeting `dev`. If new Worker bindings are needed, invoke the `cloudflare-deploy` skill instead of editing `cloudflare.config.ts` ad hoc.
