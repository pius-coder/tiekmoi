# src/components/ui/AGENTS.md

Scoped rules for `src/components/ui/` (Ndop UI Kit on Base UI + Tailwind CSS v4).

## Primitives & Architecture
- **Base UI only (`@base-ui/react`)**: compose with the `render` prop (`render={<a />}`), never `asChild`; style states with `data-*` attributes. Never introduce `@radix-ui/*`, `vaul`, or `cmdk` (D-009).
- **Product-agnostic**: `src/components/ui/` must never import `src/features/*`, `src/lib/dal/*`, `src/lib/db/*`, or `src/lib/auth/*` (enforced by `bun run check:arch`).
- **RSC-safe styling split**: keep `cva` variant helpers (`button-variants.ts`) out of `"use client"` modules so Server Components (`MarketingHeader`, landing pages) can style `<Link>`/`<a>` without hydrating client code.

## Visual & Token Rules (D-020, D-021, D-022)
- Edit colors only in `src/design/colors.json` and regenerate via `bun run tokens`; never hand-edit `src/styles/tokens.css` (ignored in `.prettierignore` so `tokens --check` matches byte-for-byte).
- Never use raw Tailwind palette utilities (`bg-blue-500`, `text-gray-600`, etc.) or emojis as UI icons; use measured tokens and `@solar-icons/react` (Linear default, Bold active).
- Colour roles are strict (D-038): `accent-*` = action or active state only; Ndop and illustration strokes = `decor`/`decor-strong`; stitching = `gold`; large fills = `panel`; QR/receipt = `paper`. No OKLCH literal inside a class.
- Follow iOS 26/27 shapes with simple frosted blur (`material-*`), never Liquid Glass (`feDisplacementMap` is allowed only inside `ndop.tsx`).
- Never combine `squircle` (`corner-shape`) with `rounded-full` (Chrome renders a rounded rectangle), and never use `transition-all` (enforced by `tests/kit-rules.test.ts`).
- Ndop touches stay discreet, matte (tint + sand grain, zero blur/glass), hook-free (RSC-safe), and use deterministic unique SVG IDs (`ndop-...`) so multiple motifs on one page never collide.

## React 19, DOM & `oxlint` Rules
- Never call `setState` synchronously inside `useEffect`; subscribe to `localStorage`/external browser state with `React.useSyncExternalStore` + custom `window` events (`tiekmoi:theme`, `tiekmoi:haptics`).
- Never mutate `ref.current` during render; update callback refs inside `React.useEffect`.
- Use `appendChild` (not `Element.append`) in client DOM helpers because `.cloudflare/types/index.d.ts` declares `HTMLRewriter`'s `Element.append` and shadows DOM `ParentNode.append`.
- Prefer native semantic elements (`<output>` over `<span role="status">`; avoid redundant `role="list"` on `<div>`). Add new custom form controls to `jsx-a11y/label-has-associated-control` in `.oxlintrc.json`.

## Testing & Visual Proof (D-023)
- Every new component or behavior ships with Vitest + Testing Library (`happy-dom`) tests and keeps `tests/kit-rules.test.ts` green.
- `@solar-icons/react` reuses static clipPath IDs when the same icon mounts twice; scope duplicate-ID tests to application IDs (`[id^='ndop-'], section[id], h1[id], h2[id], figure[id]`).
- Visually check rendered UI routes in headless Chrome at mobile (`375×812`) and desktop (`1440×900`) in both light and dark themes (catches overlapping decorations, floating cards over captions, and stacked mobile CTA arrows).
