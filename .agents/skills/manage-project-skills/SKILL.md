---
name: manage-project-skills
description: >-
  Create, update, audit, or remove internal project skills under .agents/skills/ so
  agents auto-invoke them by task intent. Use when asked to "add a skill", "create a
  skill", "turn this workflow into a skill", "update skills", or manage project skill
  triggers. Do not use for recording one-line project rules or architectural decisions.
---

# Manage Internal Project Skills

## Standard Layout
```text
.agents/skills/<skill-name>/
├── SKILL.md          # Required: frontmatter + concise steps
├── references/       # Optional: deep docs loaded only on demand
└── scripts/          # Optional: deterministic helper scripts
```

## Rules for Reliable Auto-Invocation
1. `name`: lowercase alphanumeric + hyphens (`a-z0-9-`), max 64 chars, exact match with folder name.
2. `description` (most important field — drives auto-invocation):
   - State **what** the skill does (action-oriented, third-person).
   - State **when** to use it + natural trigger phrases users actually type.
   - Add **negative scoping** (`Do not use for...`) to prevent false triggers.
   - Keep to 2–4 dense sentences (under 1024 chars).
3. Body: keep under ~60 lines; put bulky specs in `references/` and link relatively (`./references/...`).
4. Never duplicate generic coding knowledge or rules already enforced by TypeScript/linters.

## Steps
1. Check existing folders in `.agents/skills/` to avoid overlapping descriptions.
2. Create or edit `.agents/skills/<skill-name>/SKILL.md` following the rules above.
3. Verify:
   - Folder name === frontmatter `name`.
   - `description` has clear trigger conditions + negative scope.
   - Commands in the skill match `package.json` scripts.
