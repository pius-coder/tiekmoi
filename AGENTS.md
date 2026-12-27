# AGENTS.md

**First, read `docs/agents/README.md`**: what the owner wants, mistakes already made, technical traps. Then `.agents/memory/decisions.md`.

## Stack
- Brand: **tiekMoi** (always capital `M` in UI, metadata, JSON-LD, and prose; technical IDs—domains, Workers, repo, package, storage/event keys, slugs—stay lowercase `tiekmoi`).
- Framework: `vinext` (Next.js App Router on Vite 8 + React 19)
- Runtime/Deploy: Cloudflare Workers via `cf` (`cloudflare.config.ts`: `dev` -> `tiekmoi-dev` / `dev.tiekmoi.com`, prod -> `tiekmoi` / `tiekmoi.com` + `www.tiekmoi.com`)
- Styling/UI/Lang: Tailwind CSS v4, Base UI (`@base-ui/react`, zero Radix), TypeScript strict (`@/app/*` -> `./app/*`, every other `@/*` -> `./src/*`), ESM (`"type": "module"`)
- Package manager: `bun` only (`bun.lock`, pinned exact versions); never add `package-lock.json`, `pnpm-lock.yaml`, or `latest`.

## Structure (D-044, enforced by `check:arch`)
- `app/` (repo root): **route files only** (`page`, `layout`, `route`, `error`, `not-found`, `robots`, `sitemap`, icons). No components, helpers, or styles.
- `src/`: all other code: `components/ui` (kit), `components/layout`, `features/<module>`, `lib` (`dal`, `db`, `auth`, `seo`), `content` (SEO/legal copy), `design/colors.json`, `styles`. Never create `src/app/`, nor a code folder at the root.
- Root: `migrations/`, `docs/`, `seo/` (search data), `scripts/`, `tests/` (setup + kit rules), `public/`. Unit tests sit next to the file they test.

## Commands
- Dev / Preview: `bun run dev` / `bun run start`
- Full gate (run before every PR): `bun run check` (`typecheck`, `lint`, `format:check`, `check:arch`, `test`, `tokens --check`, `build`)
- Targeted checks: `bun run typecheck` (`cf workers types` + `tsc --noEmit`), `bun run lint`, `bun run format`, `bun run check:arch`, `bun run test`, `bun run tokens`, `bun run build`
- Deploy (CI-managed): `bun run deploy:dev` / `bun run deploy` / `bun run deploy:preview`

## Git & Release Flow
- Default branch is `dev`. Never push directly to `dev` or `main` (protected even for admins).
- Work on short branches from `dev` -> open PR into `dev` (Conventional Commit PR title, squash merge -> auto-deploys `dev.tiekmoi.com`).
- Requested work ends with: PR to `dev`, squash merge once CI is green, check on `dev.tiekmoi.com`. Never merge another agent's PR without the owner's word.
- Several agents work at once: one worktree, branch, and port each; start from `origin/dev` (new worktrees may be cut from a stale `main`) and merge it again before the PR.
- Production releases only via PR `dev` -> `main` (enforced by CI, merge commit so histories never diverge -> progressive rollout to `tiekmoi.com`).

## Boundaries
- **Always:** Run `bun run check` before opening a PR; keep server/API code `workerd`-compatible; create `@/*` target files before saving importers during `bun run dev`; use `appendChild` (not `append`) in client DOM code; use `node:child_process` (not global `Bun`) in `scripts/`; verify UI routes visually at `375px` & `1440px` in light & dark themes.
- **Ask First:** Any visual redesign (show 2–3 rendered variants, D-032; improve, never recreate, D-039); adding dependencies beyond D-046; changing `cloudflare.config.ts` bindings or `vite.config.ts`; any spending; deploying manually or merging `dev` -> `main`.
- **Never:** Invent a figure, review, or customer; use an emoji, a drawn photo, or a fake logo (D-037, D-040, D-042); commit a secret, the owner's name or email, or a private reference (**the repo is public**); use native Node binaries (`sharp`, `resvg`, `@napi-rs/*`) or Radix packages (`@radix-ui/*`, `vaul`, `cmdk`); store per-request state in module globals; edit `dist/`, `.next/`, `.cloudflare/`, or `src/styles/tokens.css` directly (edit `src/design/colors.json` -> `bun run tokens`).

## Session Memory (Never Forget)
- Before architecture, config, or convention changes, read `.agents/memory/decisions.md`.
- When the user specifies a rule, preference, or decision, record `Rule + Why` immediately:
  - Global invariant -> this file (keep root `AGENTS.md` under 80 lines, enforced by `check:arch`)
  - Directory-specific -> scoped `<dir>/AGENTS.md`
  - Architecture / preference / gotcha -> `.agents/memory/decisions.md`
- Delete obsolete rules immediately when superseded.

## Split Context & Auto-Skills
- `docs/agents/README.md` — Owner's expectations, past mistakes, traps, and the "done" checklist.
- `src/AGENTS.md` — Folder map of `src/` and import boundaries.
- `app/AGENTS.md` — App Router, RSC, SEO routes, and Worker route rules.
- `src/components/ui/AGENTS.md` — UI Kit (Base UI, Ndop, iOS shapes, React 19/oxlint, Vitest) rules.
- `.agents/memory/decisions.md` — Durable cross-session decisions and bug-prevention log.
- `docs/tasks/` — Ordered SaaS todo (`README.md`, one `T-NNN.md` per PR) and the SaaS agent brief; update a sheet's status in the PR that ships it.
- `src/content/` — Typed SEO/legal content modules; every search volume must match `seo/keywords.csv` (tested), every fact about another product is dated and checked at its source.
- `docs/architecture/` — Target architecture (routes, roles, MERISE, UML, KPIs, UI kit, CI/CD, SEO); read the relevant doc before any feature.
- `.agents/skills/*/SKILL.md` — Task playbooks auto-invoked by description match; always use a matching skill instead of improvising.
