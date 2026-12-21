# Dossier d'architecture tiekmoi

- Version : **v0.2**, 2026-12-21 (UI Kit sur Base UI, ajout du SEO/AEO)
- Périmètre : architecture uniquement (structure App Router, comptes et rôles, KPIs,
  UI Kit, base de données, composants, CI/CD, SEO/AEO). Aucun code applicatif n'est encore écrit.
- Base de départ : l'audit de Sociolink (`pius-coder/sociolink`), dont tiekmoi reprend le
  produit et corrige les défauts.
- Référence de conventions : le playground App Router de vinext
  (<https://app-router-playground.vinext.workers.dev/>).

## Statut des décisions

Chaque choix porte l'un de ces statuts :

| Statut | Sens |
|---|---|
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

## Questions ouvertes (à trancher avant le premier sprint)

| # | Question | Proposition | Doc |
|---|---|---|---|
| Q1 | Base : D1 (SQLite) ou Postgres via Hyperdrive ? | D1 | 02, 05 |
| Q2 | Auth : Better Auth ou implémentation maison ? | Better Auth (plugins organization + admin) | 02, 04 |
| Q3 | Fournisseur d'email transactionnel | Cloudflare Email Service, sinon Resend | 02 |
| Q4 | URL publique : `/b/{slug}` ou `/{slug}` ? | `/b/{slug}` | 03 |
| Q5 | Gestionnaire de paquets : npm, pnpm ou bun ? Le dépôt mélange les trois. | npm (déjà dans `packageManager`) | 09 |
| Q6 | Renommer le Worker et le paquet `tchekme` → `tiekmoi` | Oui, avant le premier déploiement | 02 |
| Q7 | Limites du plan gratuit | Reprendre Sociolink V3 : 3 pages, 250 Mo, 25 liens courts, 90 j d'analytics | 04 |
| Q8 | Marché cible (pays, langue des requêtes) | À fournir : il détermine les mots-clés, le fuseau et l'indicatif par défaut | 05, 10 |
| Q9 | Robots d'IA : autoriser les robots de recherche (OAI-SearchBot, PerplexityBot, Claude-SearchBot) ? Et ceux d'entraînement (GPTBot…) ? | Autoriser la recherche, décider à part pour l'entraînement | 10 |
| Q10 | Outil de données SEO et budget mensuel | Search Console + Bing (gratuits), puis treg ou DataForSEO au paiement à l'appel, plafond à fixer | 10 |

## Glossaire

- **Espace** (workspace) : l'organisation cliente. Elle possède des pages et des membres.
- **Page** : la fiche publique d'une entreprise ou d'un établissement.
- **Lien court** : `tiekmoi.com/s/{code}`, redirige vers une page avec des paramètres UTM. Un QR code encode toujours un lien court.
- **Opérateur** : membre de l'équipe tiekmoi (support, modération, super-admin).
- **DAL** (Data Access Layer) : le seul module autorisé à lire et écrire la base. Il applique le contrôle d'accès.
