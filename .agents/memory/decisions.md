# Project Decisions & Never-Forget Log

Append durable rules, preferences, and architectural choices here so future sessions never forget them.
Format: `- **D-NNN (YYYY-MM-DD):** Rule. **Why:** Reason.`
Prune superseded entries immediately.

- **D-001 (2026-12-20):** Target Cloudflare Workers via `vinext` + `cf` (`cloudflare.config.ts`), not legacy Wrangler or Node-only Next.js APIs. **Why:** Project initialized with `create-vinext-app` using `cf/config` and `@cloudflare/vite-plugin` v2.
- **D-002 (2026-12-20):** Keep root `AGENTS.md` under 80 lines with zero verbose prose; split scoped rules into `<dir>/AGENTS.md` and durable memory here. **Why:** Prevents context rot and keeps agent rule compliance high across sessions.
- **D-003 (2026-12-20):** Capture repeatable project workflows as `.agents/skills/<name>/SKILL.md` with explicit trigger phrases and negative scoping. **Why:** Agents auto-invoke the right playbook instead of re-deriving procedures each session.
- **D-004 (2026-12-21):** Product name is **tiekmoi**, served on `tiekmoi.com` (domain on Cloudflare); GitHub repo `pius-coder/tiekmoi`. Worker and package renamed `tiekmoi` (D-014). **Why:** Domain and repo chosen by the owner.
- **D-005 (2026-12-21):** tiekmoi is the SaaS successor of Sociolink (`pius-coder/sociolink`); `docs/architecture/` is the target architecture and must be read before any feature or schema work. Items marked "Proposé" there need owner approval before implementation. **Why:** Owner asked for architecture first, derived from Sociolink.
- **D-006 (2026-12-21):** App Router structure follows the vinext App Router Playground conventions (route groups, nested/parallel/intercepting routes, loading/error/not-found, `use cache` variants, `useLinkStatus`, view transitions, client context). **Why:** Owner's reference for vinext norms.
- **D-007 (2026-12-21):** Database is modeled with MERISE (rules → dictionary → MCD → MLD → MPD in `docs/architecture/05-merise.md`) and components with UML (`06-uml.md`); schema changes update 05 first. **Why:** Owner's chosen modeling method.
- **D-008 (2026-12-21):** Quality is enforced by CI/CD gates designed for AI-driven development (`docs/architecture/09-ci-cd.md`). **Why:** Owner wants AI-piloted development with high quality.
- **D-009 (2026-12-21):** UI primitives are **Base UI** (`@base-ui/react`); no `@radix-ui/*` package nor anything built on it (`vaul`, `cmdk`). Styled wrappers live in `components/ui/` (see `docs/architecture/08-ui-kit.md`). **Why:** Owner prefers Base UI over Radix; one primitive library only.
- **D-010 (2026-12-21):** SEO/AEO follows a data-first AI loop (Melvynx method): collect real data (Search Console, Bing, keyword/SERP/competitor/AI-visibility data), store results in `seo/`, agents propose changes through PRs only (`docs/architecture/10-seo.md`). **Why:** Owner's chosen reference strategy; AI without data hallucinates.
- **D-011 (2026-12-21):** SEO data comes from the **treg** CLI (`~/.local/bin/treg`, team `my-team-ryvr11`) and its Claude Code skill. The token stays in `~/.treg/config.json`, never in the repo, `.env` or `seo/`; the treg MCP server is not registered. Check `treg catalog get <id>` price before any paid call and log the cost in `seo/runs/`. **Why:** Owner set up treg for the data-first SEO loop (D-010).
- **D-012 (2026-12-21):** Stack choices: database **Cloudflare D1**, auth **Better Auth** (organization + admin plugins), email **Cloudflare Email Service**, public URL **`/b/{slug}`**. **Why:** Owner answered Q1–Q4 (`docs/architecture/README.md`).
- **D-013 (2026-12-21):** Package manager is **bun** only (`bun.lock`, `bun run`, `bunx`); no npm/pnpm lockfiles. **Why:** Owner answered Q5.
- **D-014 (2026-12-21):** Worker and package are named **tiekmoi** (renamed from `tchekme`). **Why:** Owner answered Q6; one name everywhere.
- **D-015 (2026-12-21):** Free plan: 3 pages per workspace, 1 member, 250 MB media, 25 short links (5 per page), 90 days of analytics, tiekmoi badge. **Why:** Owner answered Q7.
- **D-016 (2026-12-21):** Target market is **Cameroon**, all business sectors; French first, English later; defaults `Africa/Douala` and `+237`. **Why:** Owner answered Q8.
