# tiekMoi

La page entreprise qui tient dans un QR code, en SaaS, pour les commerces du Cameroun.

- Production (`main`) : <https://tiekmoi.com> (et <https://www.tiekmoi.com>)
- Intégration (`dev`) : <https://dev.tiekmoi.com>

Stack : vinext (App Router Next.js 16 sur Vite 8, React 19), Cloudflare Workers (`cf`),
D1 + Drizzle, Tailwind CSS v4, Base UI, Mona Sans, Solar Icons, Vitest, oxlint + Prettier.
L'architecture cible est décrite dans [`docs/architecture/`](docs/architecture/README.md).

## Commandes

```bash
bun install
bun run db:seed      # base D1 locale : migrations + trois commerces de démonstration
bun run dev          # serveur de développement
bun run check        # suite complète (types, lint, format, arch, tests, tokens, build)
bun run test         # tests Vitest (interface, puis base D1 locale)
bun run db:generate  # écrire la migration après un changement de src/lib/db/schema.ts
bun run tokens       # régénérer src/styles/tokens.css depuis src/design/colors.json
bun run lint         # oxlint (--deny-warnings)
bun run format       # prettier --write .
bun run build        # build du Worker
bun run start        # aperçu local du Worker
```

## Flux Git et déploiement

- **Aucun push direct** sur `dev` ni sur `main` (protection GitHub appliquée même aux admins).
- Tout travail part d'une branche courte issue de `dev` et passe par une **PR vers `dev`**
  (titre Conventional Commits, preview Workers automatique, squash merge → déploiement sur
  `dev.tiekmoi.com`).
- La mise en production passe uniquement par une **PR `dev` → `main`** (merge commit →
  déploiement progressif 10 % → 100 % sur `tiekmoi.com`). Voir [`docs/architecture/09-ci-cd.md`](docs/architecture/09-ci-cd.md).

## Pour les agents

Lire [`AGENTS.md`](AGENTS.md), les règles locales ([`app/AGENTS.md`](app/AGENTS.md),
[`src/components/ui/AGENTS.md`](src/components/ui/AGENTS.md)), puis
[`.agents/memory/decisions.md`](.agents/memory/decisions.md), et enfin le document de
`docs/architecture/` qui concerne la tâche. La todo et le brief de l'agent SaaS sont dans
[`docs/tasks/`](docs/tasks/README.md).
