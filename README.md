# tiekMoi

La page d'un commerce camerounais, dans un QR code : photos, horaires avec statut ouvert, WhatsApp, appel,
itinéraire. SaaS en construction, pensé pour le téléphone et les réseaux lents.

| | Adresse | Branche |
|---|---|---|
| Intégration | <https://dev.tiekmoi.com> | `dev` (par défaut) |
| Production | <https://tiekmoi.com>, <https://www.tiekmoi.com> | `main` |

## Où en est le projet (22 décembre 2026)

- **En place** : page d'accueil, pages commerce `/b/{slug}` en trois styles (sur des commerces de démonstration), trois
  outils gratuits, pages SEO, tarifs, pages légales, pages d'erreur, liste d'attente enregistrée dans D1, UI kit
  (`/design`), CI et déploiement automatique.
- **Provisoire** : `/inscription` et `/connexion` proposent la liste d'attente.
- **En cours** : la logique du SaaS (comptes, espaces, éditeur, médias, liens courts, statistiques) et la console admin.
  La todo est dans [`docs/tasks/`](docs/tasks/README.md).

## Démarrer

Il faut [bun](https://bun.sh) et Node.js 22 ou plus récent.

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

| Commande | Effet |
|---|---|
| `bun run test` | Tests Vitest (`test:watch` pour rester en attente) |
| `bun run typecheck` · `lint` · `format` | Types, oxlint, Prettier |
| `bun run check:arch` | Structure des dossiers, imports interdits, dépendances, contrastes |
| `bun run tokens` | Régénère `src/styles/tokens.css` depuis `src/design/colors.json` |
| `bun run build` · `start` | Construit le Worker, puis l'aperçu local |

## Structure

Le **routage** est dans `app/`, **tout le reste du code** dans `src/`. `bun run check:arch` refuse le contraire.

```text
app/                    routes seulement : page, layout, route, error, robots, sitemap
  (marketing)/          accueil, outils, secteurs, guides, comparatifs, tarifs, legal
  (auth)/               inscription, connexion
  (public)/b/[slug]/    page publique d'un commerce
  api/                  hello, waitlist
  design/               catalogue du UI kit et des pages d'erreur (non indexé)
src/
  components/ui/        UI kit : Base UI, formes iOS, touches ndop
  components/layout/    en-tête et pied de page
  features/             un dossier par module : marketing, public-page, seo, tools, waitlist, errors, design
  content/              textes SEO et légaux, typés
  lib/                  dal (accès aux données), seo, haptics, utils
  design/colors.json    source unique des couleurs
  styles/               CSS global et jetons générés
migrations/             schéma D1
public/                 images servies telles quelles, avec leurs crédits
tests/                  préparation des tests et règles du kit
scripts/                couleurs et garde-fous d'architecture
seo/                    mots-clés, SERP, concurrents, backlog
docs/                   architecture, tâches, guide des agents, études du UI kit
```

Imports : `@/lib/utils` vise `src/lib/utils.ts` ; `@/app/…` vise `app/`.

## Pile technique

vinext (App Router sur Vite 8), React 19, TypeScript strict, Cloudflare Workers, D1 avec Drizzle, Tailwind CSS v4,
Base UI, Mona Sans, Solar Icons, Vitest, oxlint, Prettier.

## Contribuer

1. Partir de `origin/dev` à jour, sur une branche courte.
2. Ouvrir une **PR vers `dev`**, avec un titre Conventional Commits (`feat(pages): …`). Un aperçu Cloudflare se crée seul.
3. Fusion en squash une fois la CI verte : `dev.tiekmoi.com` se met à jour.
4. Mise en production par une PR `dev` → `main`, sur décision du propriétaire.

Aucun push direct sur `dev` ni sur `main`. Le détail est dans [`09-ci-cd.md`](docs/architecture/09-ci-cd.md).

## Documentation

| Document | Pour |
|---|---|
| [`docs/agents/README.md`](docs/agents/README.md) | **Agents : à lire en premier.** Ce que veut le propriétaire, erreurs déjà commises, pièges techniques |
| [`AGENTS.md`](AGENTS.md) | Règles courtes, chargées à chaque session (aussi dans `app/`, `src/` et `src/components/ui/`) |
| [`.agents/memory/decisions.md`](.agents/memory/decisions.md) | Décisions durables, avec leur raison |
| [`docs/architecture/`](docs/architecture/README.md) | Vision, pile, routes, accès, base de données, UML, KPIs, UI kit, CI/CD, SEO |
| [`docs/tasks/`](docs/tasks/README.md) | Todo du SaaS, une fiche par PR, et le brief de l'agent |
| [`seo/README.md`](seo/README.md) | Données de recherche et comment les mettre à jour |

Les photos de démonstration sont sous licence libre : [`public/demo/CREDITS.md`](public/demo/CREDITS.md).
