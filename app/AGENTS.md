# app/AGENTS.md

Scoped rules for `app/` (Vinext App Router on Cloudflare Workers).

- **Route files only** (D-044): `page`, `layout`, `loading`, `error`, `not-found`, `route`, `robots`, `sitemap`, icons. Components, helpers, styles, and tests live in `src/`; a route loads data, sets metadata, and renders a feature. `check:arch` fails otherwise.
- No React hook in a Server Component (`useId`, `useMemo` crash the route here); give SVG IDs a fixed value.
- Server Components are default; add `"use client"` only when using React hooks, event handlers, or browser APIs.
- Keep pure styling helpers (e.g., `cva` variants in `src/components/ui/button-variants.ts`) in plain `.ts` files outside `"use client"` so RSC pages and shells stay zero-JS.
- Route Handlers (`app/api/**/route.ts`) run on `workerd`: use Web APIs (`Request`, `Response`, `fetch`, `crypto.subtle`), not Node-only APIs or native addons.
- Use `next/navigation` for routing; avoid manual raw URL mutation in middleware; import internal modules with `@/*`.
- **Vinext dev cache gotcha:** Create a new `@/*` module *before* saving a file that imports it while `bun run dev` runs; otherwise `vinext`'s alias resolver caches an extensionless ID in the RSC graph until the importer is re-saved or dev restarts.
- Verify any `"use cache"` / PPR / ISR behavior against `bun run build` and `bun run start` (partial support in `vinext`).
- Images use `@vinext/cloudflare` request-time optimizer (`IMAGES` binding); do not introduce `sharp`.
- SEO routes (`robots.ts`, `sitemap.ts`, JSON-LD): keep all AI crawlers allowed (D-017), share one source of truth for rendered copy and structured data (e.g. `src/features/marketing/content.ts`), and escape `<` as `\u003c` inside `application/ld+json`.
- **404 under `loading.tsx`:** the loading screen flushes a 200, so check that the resource exists in the segment's `layout.tsx` (above the loading boundary) and put `not-found.tsx` / `error.tsx` one segment up (D-043). Error copy and codes live in `src/features/errors/content.ts`; preview them at `/design/erreurs`.
