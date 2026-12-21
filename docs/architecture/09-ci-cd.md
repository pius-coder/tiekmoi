# 09 — CI/CD et qualité pilotée par IA

Objectif : un agent IA peut livrer une fonctionnalité de bout en bout, mais rien n'atteint
la production sans passer les mêmes contrôles automatiques et une approbation humaine.

## 1. Environnements

| Environnement | URL | Base D1 | Déclencheur | Données |
|---|---|---|---|---|
| Local | `localhost:5173` (`bun run dev`) | D1 locale (Miniflare) | Développeur ou agent | Jeu de seed |
| Preview | URL de preview Workers par PR (`tiekmoi-dev`) | `tiekmoi-preview` (partagée, réinitialisable) | Chaque push sur une PR vers `dev` | Seed |
| Dev | `dev.tiekmoi.com` | `tiekmoi-dev` | Merge de PR sur `dev` | Seed + données de test |
| Production | `tiekmoi.com` / `www.tiekmoi.com` | `tiekmoi-prod` | Merge de PR `dev` → `main` | Réelles |

Chaque environnement a ses propres bindings (D1, R2, KV, Analytics Engine) et secrets. Aucune
donnée de production ne sort de la production.

## 2. Branches et conventions

- **Flux à deux branches (`dev` → `main`)** :
  - Jamais de push direct sur `dev` ni sur `main` (protection GitHub appliquée y compris aux admins).
  - Les branches courtes (`feat/…`, `fix/…`, `chore/…`, `docs/…`) ouvrent toujours une **PR vers `dev`** (squash merge).
  - La mise en production passe uniquement par une **PR de `dev` vers `main`** (contrôle CI bloquant `Enforce branch flow`, merge commit pour garder `dev` et `main` alignés).
- **Conventional Commits** sur le titre de PR (`feat(pages): …`), vérifiés en CI. Ils
  alimentent le changelog des releases.
- **Une PR = une fiche de tâche** (`docs/tasks/T-NNN.md`) quand la PR vient d'un agent.

## 3. Pipeline

```mermaid
flowchart LR
  subgraph PR["Pull request → dev"]
    A1[bun install --frozen-lockfile] --> A2[cf workers types] --> A3[tsc --noEmit]
    A3 --> A4[oxlint + prettier --check]
    A4 --> A5["check:arch + vitest"]
    A5 --> A6["drizzle-kit check<br/>migrations cohérentes"]
    A6 --> A7[vite build + bun audit]
    A7 --> A8["déploiement preview<br/>(--mode dev)"]
    A8 --> A9["Smoke sur l'URL preview"]
    A9 --> A10[Revue et merge humain]
  end
  subgraph DEV["Merge sur dev"]
    B1[migrations dev] --> B2["deploy tiekmoi-dev<br/>(dev.tiekmoi.com)"] --> B3[smoke dev]
  end
  subgraph MAIN["PR dev → main"]
    C1["Enforce branch flow<br/>(dev → main uniquement)"] --> C2[migrations prod]
    C2 --> C3["deploy progressif<br/>10 % → 100 %<br/>(tiekmoi.com + www)"] --> C4[smoke prod]
    C4 -->|échec| C5[rollback de version]
  end
  A10 --> DEV --> MAIN
```

### Contrôles requis

| Contrôle | Seuil bloquant |
|---|---|
| Types | 0 erreur, `strict`, pas de `any` explicite |
| Lint | 0 erreur, règles d'import de 06 §3 |
| Tests unitaires | 100 % verts ; couverture ≥ 90 % sur `lib/dal` et `lib/security` |
| Tests d'architecture | Voir §5 |
| Migrations | `drizzle-kit check` sans écart ; migration rétrocompatible (§4) |
| Build | Réussi ; page publique ≤ 60 Ko de JS gzip hors React |
| Smoke E2E | Inscription, création, publication, visite publique, scan de lien court |
| Lighthouse (page publique de démo, mobile) | Performance ≥ 90, accessibilité ≥ 95 |
| Sécurité | `bun audit --audit-level=high` sans alerte ; revue sécurité IA sur les PR qui touchent `lib/auth`, `lib/dal`, `lib/security`, `api/` |

Un script `bun run check` lance localement exactement les contrôles 1 à 6, pour qu'un agent
vérifie son travail avant d'ouvrir la PR.

## 4. Migrations de base

1. Le schéma change d'abord dans `05-merise.md`, puis dans `lib/db/schema.ts`.
2. `drizzle-kit generate` produit le SQL dans `migrations/`, versionné et relu.
3. Règle **expand / contract** : une migration n'enlève ni ne renomme une colonne encore lue
   par la version en production. On ajoute, on déploie, on migre les données, puis on retire
   dans une release suivante.
4. La CI applique les migrations avant le déploiement du code, environnement par
   environnement. **À vérifier** : la commande avec `cf` (sinon `wrangler d1 migrations apply`).
5. Avant chaque migration de production : export D1 (Time Travel de D1 permet aussi de
   revenir à un instant donné).

## 5. Qualité pilotée par IA

### Contrat des agents

| Élément | Rôle |
|---|---|
| `AGENTS.md`, `app/AGENTS.md` | Règles globales et par dossier (moins de 80 lignes à la racine) |
| `.agents/memory/decisions.md` | Décisions durables, avec leur raison |
| `.agents/skills/*` | Procédures déclenchées par l'intention |
| `docs/architecture/` | Ce dossier : la cible, à lire avant tout chantier |
| `docs/tasks/T-NNN.md` | Fiche de tâche : objectif, documents de référence, critères d'acceptation, tests négatifs attendus, fichiers concernés |

Skills à ajouter (proposé) : `db-migration` (schéma → migration → doc), `feature-module`
(squelette `features/<module>`), `write-tests` (unitaires et négatifs d'autorisation),
`architecture-sync` (mettre à jour ce dossier quand le code diverge), `seo-loop` (boucle SEO
hebdomadaire, voir 10 §7).

### Tests d'architecture (garde-fous automatiques)

Ces tests échouent si un agent s'écarte de l'architecture :

- chaque dossier de premier niveau de `app/` figure dans la liste des slugs réservés ;
- chaque route de `(dashboard)` et `(ops)` a un `loading.tsx` et un `error.tsx` dans sa zone ;
- aucun fichier `"use client"` n'importe `lib/dal`, `lib/db` ou `lib/auth` ;
- chaque fonction exportée de `lib/dal` prend un `AccessContext` en premier argument ;
- chaque Server Action appelle un schéma Zod avant le DAL ;
- les tables du schéma Drizzle correspondent à la liste du MLD (05 §4) ;
- pour chaque permission de 04 §3, un test vérifie qu'un rôle refusé reçoit 403 et qu'un
  non-membre reçoit 404.

### Revue de PR

1. L'agent ouvre la PR avec le modèle (`.github/pull_request_template.md`) : fiche liée,
   documents mis à jour, migrations, permissions touchées, tags de cache invalidés, captures.
2. Revue automatique par Claude (correction, sécurité, respect de `AGENTS.md` et de ce dossier).
3. L'agent corrige les remarques ; la CI repasse.
4. Un humain approuve et merge. Les agents ne mergent jamais et ne déploient jamais en production.

### Dépendances

Versions épinglées (fin des `latest`), un seul gestionnaire de paquets (Q5), Renovate
groupé par semaine ; les mises à jour de patch passent si la CI est verte, les mineures et
majeures sont relues.

## 6. Secrets

| Secret | Où | Usage |
|---|---|---|
| `CLOUDFLARE_API_TOKEN` | GitHub, environnements `preview`, `dev`, `production` | Déploiement (modèle « Edit Cloudflare Workers » + D1 + DNS + Analytics lecture) |
| `CLOUDFLARE_ACCOUNT_ID` | GitHub | Idem |
| `BETTER_AUTH_SECRET` | Secret du Worker, par environnement | Signature des sessions |
| `TURNSTILE_SECRET` | Secret du Worker | Vérification CAPTCHA |
| `ANALYTICS_SQL_TOKEN` | Secret du Worker | Lecture SQL d'Analytics Engine par le cron |
| `ANTHROPIC_API_KEY` ou app GitHub Claude | GitHub | Revue IA |

Aucun secret dans le dépôt ; `.env*` reste ignoré par git.

## 7. Déploiement, observabilité, retour arrière

- Déploiement : `bunx vinext-cloudflare deploy --env dev` (dev) et `bunx vinext-cloudflare deploy` / `cf workers versions create --prebuilt` + `cf workers deployments create --strategy percentage` (production) avec `CLOUDFLARE_API_TOKEN` et `CLOUDFLARE_ACCOUNT_ID`. Previews par PR vers `dev` : `bunx vinext-cloudflare previews deploy --preview-name pr-<N> --mode dev` (déploie une preview sous `tiekmoi-dev` sans toucher la production).
- Domaines : `dev.tiekmoi.com` déclaré sur le mode `dev` (`tiekmoi-dev`) et `tiekmoi.com` + `www.tiekmoi.com` déclarés sur la production (`tiekmoi`) dans `cloudflare.config.ts` (D-019).
- Mise en production progressive par versions de Worker (10 %, puis 100 %), retour arrière
  vers la version précédente en une commande.
- Observabilité : `observability` activé dans `cloudflare.config.ts`, `instrumentation.ts`
  (`onRequestError`) pour journaliser les erreurs serveur ; alertes sur le taux de 5xx et le
  p75 TTFB de `/b/*`.
- Préchauffage du cache après déploiement : `--traffic-aware-warm-cache` dès que le domaine
  personnalisé a du trafic.

## 8. Définition de « terminé »

Une tâche est terminée quand : ses critères d'acceptation passent, ses tests négatifs
d'autorisation existent, `bun run check` est vert, la preview fonctionne, la documentation
concernée est à jour, et la PR est approuvée par un humain.
