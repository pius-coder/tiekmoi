---
name: record-decision
description: >-
  Persist user rules, preferences, architectural decisions, or bug workarounds across
  sessions so future agents never forget them. Use when the user says "remember this",
  "always do X", "never do Y", "don't forget", or finalizes an architectural choice or
  project convention. Do not use for multi-step repeatable task workflows (use manage-project-skills).
---

# Record Cross-Session Decision / Rule

## Routing (Keep Root Lean)
- **Global invariant** (applies to every task/file): add 1 bullet to root `AGENTS.md` (must stay < 80 lines).
- **Directory-scoped rule** (e.g., `app/`): add 1 bullet to `<dir>/AGENTS.md` (create it if needed).
- **Architecture decision, preference, or gotcha**: append to `.agents/memory/decisions.md`.
- **Enforceable by linter/tsconfig/hook**: put it in tooling config instead of Markdown.

## Steps
1. Read target file (`AGENTS.md`, `<dir>/AGENTS.md`, or `.agents/memory/decisions.md`) first to avoid duplicates.
2. Write the entry with **Rule + Why** (never omit *Why*, or future sessions will re-propose rejected paths):
   `- **D-NNN (YYYY-MM-DD):** <Rule>. **Why:** <Short reason>.`
3. If the new rule replaces an older one, delete the obsolete entry immediately.
4. Keep wording terse—no prose paragraphs.
