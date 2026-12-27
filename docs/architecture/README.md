# Dossier d'architecture tiekMoi

- Version : **v0.5**, 2026-12-22 (code dans `src/`, trois styles de page commerce, pages d'erreur, guide des agents)
- Avancement réel :
  - **En place** : CI/CD GitHub Actions et Cloudflare Workers ; UI Kit Ndop et catalogue `/design` ; page d'accueil ; `/b/{slug}` en trois styles (devanture, comptoir, quartier) **sur données de démonstration** ; 3 outils gratuits, 5 pages secteur, 3 guides, 2 comparatifs, tarifs et pages légales ; toutes les pages d'erreur ; `robots.txt`, `sitemap.xml`, `llms.txt`, JSON-LD ; première table D1 (`waitlist_entry`) et `POST /api/waitlist`.
  - **Provisoire** : `/inscription` et `/connexion` affichent « Disponible bientôt » et la liste d'attente.
  - **En cours** : la logique métier (Drizzle, Better Auth, DAL, espace client, R2, liens courts, analytics) puis la console admin, dans l'ordre de [`../tasks/README.md`](../tasks/README.md). Les ajouts nécessaires sont approuvés (D-046).
- Structure : le routage dans `app/`, tout le reste du code dans `src/` (D-044) ; voir le [README](../../README.md#structure).
- Agents : commencer par [`../agents/README.md`](../agents/README.md).
- Base de départ : l'audit de Sociolink (`pius-coder/sociolink`), dont tiekMoi reprend le
  produit et corrige les défauts.
- Référence de conventions : le playground App Router de vinext
  (<https://app-router-playground.vinext.workers.dev/>).

## Statut des décisions

Chaque choix porte l'un de ces statuts :

| Statut | Sens |
|---|---|
| **En place** | Implémenté, vérifié par `bun run check` et déployé. |
| **Décidé** | Choisi par le propriétaire. Aussi inscrit dans `.agents/memory/decisions.md`. |
| **Proposé** | Recommandation de l'architecte, à valider. Ne pas implémenter sans accord. |
| **À vérifier** | Dépend d'un comportement de vinext ou de Cloudflare à confirmer par un test. |

## Documents

| # | Fichier | Contenu |
|---|---|---|
| 01 | [01-vision.md](01-vision.md) | Produit, héritage de Sociolink, modules, domaines |
| 02 | [02-stack.md](02-stack.md) | Stack technique et bindings Cloudflare |
| 03 | [03-app-router.md](03-app-router.md) | Arborescence `app/`, conventions vinext, rendu et cache |
| 04 | [04-acces.md](04-acces.md) | Visiteurs, utilisateurs, admins : rôles, permissions, contrôles |
| 05 | [05-merise.md](05-merise.md) | Base de données : dictionnaire, règles, MCD, MLD, MPD |
| 06 | [06-uml.md](06-uml.md) | Cas d'utilisation, composants, classes, séquences, états |
| 07 | [07-kpis.md](07-kpis.md) | Événements, pipeline analytics, indicateurs |
| 08 | [08-ui-kit.md](08-ui-kit.md) | UI Kit, tokens, inventaire des composants |
| 09 | [09-ci-cd.md](09-ci-cd.md) | Environnements, pipeline, qualité pilotée par IA |
| 10 | [10-seo.md](10-seo.md) | SEO et AEO : surfaces, fondations techniques, boucle IA fondée sur les données |

Ordre de lecture pour un agent : 01 → 02 → 03 → 04, puis le document du chantier en cours.
Les tâches et leur ordre : [`../tasks/README.md`](../tasks/README.md).

## Questions tranchées (2026-12-21)

| # | Question | Décision | Doc |
|---|---|---|---|
| Q1 | Base de données | **Cloudflare D1** | 02, 05 |
| Q2 | Authentification | **Better Auth** (plugins organization + admin) | 02, 04 |
| Q3 | Email transactionnel | **Cloudflare Email Service** | 02 |
| Q4 | URL publique | **`/b/{slug}`** | 03 |
| Q5 | Gestionnaire de paquets | **bun** (`bun.lock`) | 09 |
| Q6 | Nom du Worker et du paquet | **tiekmoi** (renommés) | 02 |
| Q7 | Plan gratuit | **3 pages, 1 membre, 250 Mo, 25 liens courts, 90 j d'analytics** | 04 |
| Q8 | Marché cible | **Cameroun, tous secteurs** ; français d'abord, anglais ensuite | 01, 05, 10 |
| Q9 | Robots d'IA | **Tous autorisés** : recherche (OAI-SearchBot, PerplexityBot, Claude-SearchBot…) et entraînement (GPTBot, ClaudeBot, Google-Extended, CCBot…) | 10 |
| Q10 | Données SEO et budget | **treg** (D-011) ; plafonds : 10 $ pour la recherche initiale, 2 $ par run hebdomadaire, 10 $ par mois (D-018) | 10 |

## Questions ouvertes

Aucune au 2026-12-22. Deux éléments attendent le propriétaire avant la production : l'identité de
l'éditeur (mentions légales) et la boîte `contact@tiekmoi.com` (D-036).

## Glossaire

- **Espace** (workspace) : l'organisation cliente. Elle possède des pages et des membres.
- **Page** : la fiche publique d'une entreprise ou d'un établissement.
- **Lien court** : `tiekmoi.com/s/{code}`, redirige vers une page avec des paramètres UTM. Un QR code encode toujours un lien court.
- **Opérateur** : membre de l'équipe tiekMoi (support, modération, super-admin).
- **DAL** (Data Access Layer) : le seul module autorisé à lire et écrire la base. Il applique le contrôle d'accès.
