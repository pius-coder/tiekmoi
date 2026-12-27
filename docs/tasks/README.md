# Todo : construire le SaaS tiekMoi

Le site public est en place ; il reste **la logique métier et la console admin**. Une fiche = une
PR vers `dev`. Le brief de l'agent est dans [PROMPT-agent-saas.md](PROMPT-agent-saas.md).

Quand une fiche est livrée : cocher ses critères, passer son statut à « Fait (PR n° …) » dans la
fiche et dans ce tableau.

| Fiche | Sujet | Dépend de | Statut |
|---|---|---|---|
| [T-001](T-001.md) | Socle de données : D1, Drizzle, migrations | — | Fait (PR n° 16) |
| [T-002](T-002.md) | Comptes : Better Auth, emails, anti-abus | T-001 | À faire |
| [T-003](T-003.md) | DAL et permissions | T-002 | À faire |
| [T-004](T-004.md) | Espace client : coquille et accueil | T-003 | À faire |
| [T-005](T-005.md) | Pages : éditeur, publication, `/b/` depuis D1 | T-004 | À faire |
| [T-006](T-006.md) | Médias : envoi, contrôle, quotas | T-005 | À faire |
| [T-007](T-007.md) | Liens courts et QR codes suivis | T-005 | À faire |
| [T-008](T-008.md) | Collecte et agrégation des statistiques | T-005 | À faire |
| [T-009](T-009.md) | Tableaux de bord du commerçant | T-008 | À faire |
| [T-010](T-010.md) | Membres et invitations | T-004 | À faire |
| [T-011](T-011.md) | Paramètres, forfait et suppression | T-004 | À faire |
| [T-012](T-012.md) | Console admin : accès et indicateurs | T-003, T-008 | À faire |
| [T-013](T-013.md) | Console admin : utilisateurs, espaces, pages | T-012 | À faire |
| [T-014](T-014.md) | Signalements et modération | T-012 | À faire |
| [T-015](T-015.md) | Console admin : liste d'attente, flags, audit | T-012 | À faire |
| [T-016](T-016.md) | SEO des pages clients | T-005 | À faire |
| [T-017](T-017.md) | Ouverture | toutes | À faire |

## Déjà fait (ne pas refaire)

| Quoi | Où |
|---|---|
| UI kit complet, catalogue `/design` | `src/components/ui/`, 08 |
| Landing | `src/features/marketing/` |
| Page publique `/b/[slug]` sur données de démonstration, 3 styles (devanture, comptoir, quartier) | `src/features/public-page/` |
| 3 outils gratuits, 5 secteurs, 3 guides, 2 comparatifs, tarifs, légal | `src/content/`, `src/features/seo/`, `src/features/tools/` |
| Liste d'attente enregistrée dans D1 | `src/features/waitlist/`, `app/api/waitlist/`, `src/lib/dal/waitlist.ts` |
| `robots.txt`, `sitemap.xml`, `llms.txt`, JSON-LD | `app/`, `src/lib/seo/` |
| Pages d'erreur (404, 500, 401, 403, 410, 429, hors ligne) | `src/features/errors/`, `/design/erreurs` |
| Structure `app/` et `src/`, avec garde-fou | D-044, `scripts/check-architecture.ts` |
| CI, déploiement dev et production | `.github/workflows/`, 09 |

## À la charge du propriétaire

| Quoi | Bloque |
|---|---|
| Créer la redirection d'email `contact@tiekmoi.com` (Cloudflare Email Routing) : l'adresse est publiée sur les pages légales | Production |
| Identité de l'éditeur dans `src/content/legal.ts` : nom ou société, adresse, immatriculation, responsable de la publication | Production |
| Prendre le plan Cloudflare **Workers Paid** (5 $ par mois), prévu le 23 décembre 2026 | T-002 en dépend |
| Créer les secrets (`BETTER_AUTH_SECRET`, `TURNSTILE_SECRET`, `ANALYTICS_SQL_TOKEN`) quand l'agent les demande | T-002, T-008 |
