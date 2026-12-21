# Project Decisions & Never-Forget Log

Append durable rules, preferences, and architectural choices here so future sessions never forget them.
Format: `- **D-NNN (YYYY-MM-DD):** Rule. **Why:** Reason.`
Prune superseded entries immediately.

- **D-001 (2026-12-20):** Target Cloudflare Workers via `vinext` + `cf` (`cloudflare.config.ts`), not legacy Wrangler or Node-only Next.js APIs. **Why:** Project initialized with `create-vinext-app` using `cf/config` and `@cloudflare/vite-plugin` v2.
- **D-002 (2026-12-20):** Keep root `AGENTS.md` under 80 lines with zero verbose prose; split scoped rules into `<dir>/AGENTS.md` and durable memory here. **Why:** Prevents context rot and keeps agent rule compliance high across sessions.
- **D-003 (2026-12-20):** Capture repeatable project workflows as `.agents/skills/<name>/SKILL.md` with explicit trigger phrases and negative scoping. **Why:** Agents auto-invoke the right playbook instead of re-deriving procedures each session.
