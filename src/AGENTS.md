# src/AGENTS.md

Scoped rules for `src/`: every line of code that is not a route (D-044).

| Folder | Holds | May import |
|---|---|---|
| `components/ui/` | Product-agnostic kit (own `AGENTS.md`) | `lib/utils`, `lib/haptics` only |
| `components/layout/` | Site shells (header, footer) | `components/ui`, `lib` |
| `features/<module>/` | One business module: UI, actions, queries, tests | `components`, `content`, `lib` (never `lib/db`) |
| `content/` | Typed SEO and legal copy, no JSX | its own types, `components/ui` (e.g. `ndop`) |
| `lib/dal/` | The **only** code that reads or writes the database, with access checks | `lib/db`, `lib/auth`, `lib/security` |
| `lib/seo/`, `lib/security/` (T-003) | Pure server or shared helpers | `lib` |
| `design/colors.json`, `styles/` | Colour source; global CSS and the generated `tokens.css` | — |

- Import with `@/…` (`@/lib/utils` = `src/lib/utils.ts`); a route file is `@/app/…`, imported by tests only.
- A route in `app/` stays thin: load data, choose metadata, render a component from `src/features/`.
- Tests sit next to the file (`foo.tsx`, `foo.test.tsx`). New shared helper? Look in `lib/` and `features/public-page/utils.ts` first.
- A module used by two features moves to `components/` or `lib/`; features stay loosely coupled.
- Boundaries are enforced by `bun run check:arch`. Fix the import, never the guard.
