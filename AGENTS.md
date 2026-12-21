# AGENTS.md

## Stack
- Framework: `vinext` (Next.js App Router on Vite 8 + React 19)
- Runtime/Deploy: Cloudflare Workers via `cf` (`cloudflare.config.ts`)
- Styling/Lang: Tailwind CSS v4, TypeScript strict (`@/*` -> `./*`), ESM (`"type": "module"`)

## Commands
- Dev: `npm run dev`
- Build: `npm run build`
- Preview Worker: `npm run start`
- Worker types: `npx cf workers types` (run before standalone typecheck)
- Typecheck: `npx tsc --noEmit`
- Deploy: `npm run deploy`

## Boundaries
- **Always:** Run `npx cf workers types` before `npx tsc --noEmit`; verify Workers (`workerd`) compatibility for server code; keep edits minimal.
- **Ask First:** Adding npm dependencies; changing `cloudflare.config.ts` bindings or `vite.config.ts`; deploying (`npm run deploy`).
- **Never:** Use native Node binaries (`sharp`, `resvg`, `@napi-rs/*`) in Worker runtime; store per-request state in module globals; edit `dist/`, `.next/`, or `.cloudflare/`.

## Session Memory (Never Forget)
- Before architecture, config, or convention changes, read `.agents/memory/decisions.md`.
- When the user specifies a rule, preference, or decision during any session, record `Rule + Why` immediately:
  - Global invariant -> this file (keep root `AGENTS.md` under 80 lines)
  - Directory-specific -> scoped `<dir>/AGENTS.md`
  - Architecture / preference / gotcha -> `.agents/memory/decisions.md`
- Delete obsolete rules immediately when superseded.

## Split Context & Auto-Skills
- `app/AGENTS.md` — App Router, RSC, and Worker route rules (auto-loaded in `app/`).
- `.agents/memory/decisions.md` — Durable cross-session decisions and "never forget" log.
- `docs/architecture/` — Target architecture (routes, roles, MERISE, UML, KPIs, UI kit, CI/CD); read the relevant doc before any feature.
- `.agents/skills/*/SKILL.md` — Task playbooks auto-invoked by description match; always use a matching skill instead of improvising.
