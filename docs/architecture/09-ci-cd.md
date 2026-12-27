# 09 — CI/CD et qualité pilotée par IA

Objectif : un agent IA peut livrer une fonctionnalité de bout en bout, mais rien n'atteint
la production sans passer les mêmes contrôles automatiques et une approbation humaine.

## 1. Environnements

| Environnement | URL | Base D1 | Déclencheur | Données |
|---|---|---|---|---|
| Local | `localhost:5173` (`bun run dev`) | D1 locale (Miniflare) | Développeur ou agent | `bun run db:seed` |
| Preview | URL de preview Workers par PR (`tiekmoi-dev`) | `tiekmoi-dev-db` aujourd'hui ; `tiekmoi-preview` prévue (§4) | Chaque push sur une PR vers `dev` | Seed |
| Dev | `dev.tiekmoi.com` | `tiekmoi-dev-db` | Merge de PR sur `dev` | Seed + données de test |
| Production | `tiekmoi.com` / `www.tiekmoi.com` | `tiekmoi-db` | Merge de PR `dev` → `main` | Réelles |

Chaque environnement a ses propres bindings (D1, R2, KV, Analytics Engine) et secrets. Aucune
donnée de production ne sort de la production.

## 2. Branches et conventions (en place, D-019, D-024)

- **Branche par défaut GitHub : `dev`**.
- **Flux à deux branches (`dev` → `main`)** :
  - Jamais de push direct sur `dev` ni sur `main` (`enforce_admins: true` sur les deux branches). Pour permettre au propriétaire solo de merger ses propres PR sans blocage GitHub (« impossible d'approuver sa propre PR »), `required_pull_request_reviews` est actif avec `required_approving_review_count: 0`.
  - Les branches courtes (`feat/…`, `fix/…`, `chore/…`, `docs/…`) ouvrent toujours une **PR vers `dev`** (squash merge).
  - La mise en production passe uniquement par une **PR de `dev` vers `main`** (contrôle CI bloquant `Enforce branch flow`, **merge commit** avec `required_linear_history: false` pour éviter toute divergence d'historique entre `dev` et `main`).
- **Conventional Commits** sur le titre de PR (`feat(pages): …`), vérifiés en CI (`Conventional PR title`). Ils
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

| Contrôle | Seuil bloquant | Statut |
|---|---|---|
| Types (`bun run typecheck`) | 0 erreur (`cf workers types` + `tsc --noEmit`, `strict`, pas de `any` explicite) | **En place** |
| Lint & format (`bun run lint`, `format:check`) | 0 erreur (`oxlint --deny-warnings`), 0 écart Prettier (`src/styles/tokens.css` exclu) | **En place** |
| Tests d'architecture (`bun run check:arch`) | Voir §5 | **En place** (socle) |
| Tests unitaires (`bun run test`) | 100 % verts ; couverture ≥ 90 % sur `src/lib/dal` et `src/lib/security` dès leur création | **En place (UI)** / Prévu (DAL) |
| Contrastes WCAG (`bun run tokens --check`) | 100 % des couleurs dans sRGB et paires au-dessus du seuil WCAG | **En place** |
| Migrations (`bun run db:check`) | Schéma et migrations identiques ; migration rétrocompatible (§4) | **En place** |
| Build (`bun run build`) | Réussi ; budget JS page publique ≤ 60 Ko gzip hors React à contrôler sur `/b/*` | **En place** (build) |
| Sécurité (`bun audit --audit-level=high`) | 0 vulnérabilité high+ ; revue sécurité IA sur `src/lib/auth`, `src/lib/dal`, `src/lib/security`, `api/` | **En place** (audit) |
| Smoke preview / dev / prod | `/` et `/api/hello` `200 OK` ; E2E parcours complets dès le backend | **En place** (smoke HTTP) |
| Contrôle visuel & Lighthouse | Mobile `375 px` + bureau `1440 px` (clair & sombre) sur changement UI (D-030) ; Lighthouse mobile Perf ≥ 90, A11y ≥ 95 | Manuel (Chrome) / Prévu (Lighthouse CI) |

Le script `bun run check` lance localement `typecheck`, `lint`, `format:check`, `check:arch`,
`db:check`, `test`, `tokens --check` et `build`, pour qu'un agent vérifie tout son travail avant d'ouvrir la PR.

## 4. Migrations de base (en place, T-001)

1. Le schéma change d'abord dans `05-merise.md`, puis dans `src/lib/db/schema.ts`.
2. `bun run db:generate` (`drizzle-kit generate`) produit le SQL dans `migrations/`, versionné et
   **relu**. `bun run db:check` échoue si le schéma et les migrations ne disent plus la même chose.
3. Règle **expand / contract** : une migration n'enlève ni ne renomme une colonne encore lue
   par la version en production. On ajoute, on déploie, on migre les données, puis on retire
   dans une release suivante. SQLite recrée la table pour modifier un `CHECK` : relire deux fois
   une migration qui contient `DROP TABLE`, et ne jamais en accepter une sur `waitlist_entry`.
4. La CI applique les migrations avant le déploiement du code, environnement par
   environnement, avec `bun scripts/db.ts migrate <dev|production>`. Ce script retrouve
   l'identifiant de la base par son nom (`cf d1 migrations apply` refuse un nom), la crée au premier
   déploiement, applique, puis redemande à la base ce qui manque et échoue s'il reste une migration.
5. En production, le script note d'abord un point de retour Time Travel dans le journal ; pour
   revenir en arrière : `bunx cf d1 time-travel restore <id> --bookmark <point>`.
6. En local : `bun run db:migrate`, ou `bun run db:seed` pour y ajouter les trois commerces de
   démonstration. Arrêter `bun run dev` avant.

Chaque PR vers `dev` affiche les migrations que sa fusion appliquera (étape « Pending D1
migrations »). **Limite connue** : les previews de PR utilisent la base de dev, pas encore migrée.
Une base de preview séparée est à ajouter avant la première PR dont l'écran lit une nouvelle table.

## 5. Qualité pilotée par IA

### Contrat des agents

| Élément | Rôle |
|---|---|
| `AGENTS.md`, `app/AGENTS.md`, `src/components/ui/AGENTS.md` | Règles globales et par dossier (moins de 80 lignes à la racine, vérifié par `check:arch`) |
| `.agents/memory/decisions.md` | Décisions durables, avec leur raison |
| `.agents/skills/*` | Procédures déclenchées par l'intention |
| `docs/architecture/` | Ce dossier : la cible, à lire avant tout chantier |
| `docs/tasks/T-NNN.md` | Fiche de tâche : objectif, documents de référence, critères d'acceptation, tests négatifs attendus, fichiers concernés |

Skills à ajouter (proposé) : `db-migration` (schéma → migration → doc), `feature-module`
(squelette `src/features/<module>`), `write-tests` (unitaires et négatifs d'autorisation),
`architecture-sync` (mettre à jour ce dossier quand le code diverge), `seo-loop` (boucle SEO
hebdomadaire, voir 10 §7).

### Tests d'architecture (garde-fous automatiques)

**Déjà actifs** dans `scripts/check-architecture.ts` (`bun run check:arch`) et `tests/kit-rules.test.ts` :

- aucun lockfile autre que `bun.lock` (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock` interdits) ;
- `AGENTS.md` racine strictement ≤ 80 lignes (D-002) ;
- structure (D-044) : aucun dossier de code à la racine, pas de `src/app/`, et uniquement des fichiers de route dans `app/` ;
- aucune dépendance Radix (`@radix-ui/*`, `vaul`, `cmdk`), aucun binaire natif (`sharp`, `resvg`, `@napi-rs/*`), aucune version `latest` ou `*` dans `package.json` ;
- frontières d'imports : `src/components/ui/` n'importe ni `src/features/`, ni `src/lib/dal`, `src/lib/db`, `src/lib/auth` ; `app/` et `src/features/` n'importent jamais `src/lib/db` ; aucun fichier `"use client"` n'importe `src/lib/dal`, `src/lib/db` ou `src/lib/auth` ;
- contrastes WCAG et génération des tokens à jour (`scripts/tokens.ts --check`) ;
- les tables et colonnes de `src/lib/db/schema.ts` correspondent au MLD (05 §4) et à une vraie D1 migrée (`src/lib/db/schema.d1.test.ts`) ;
- règles UI Kit source (`tests/kit-rules.test.ts`) : pas de `squircle` sur `rounded-full`, pas de `transition-all`, pas de couleurs Tailwind brutes, pas de Liquid Glass hors `ndop.tsx`, pas de Radix.

**À ajouter dès l'arrivée du backend (D1, Better Auth, routes client/ops)** :

- chaque dossier de premier niveau de `app/` figure dans la liste des slugs réservés ;
- chaque route de `(dashboard)` et `(ops)` a un `loading.tsx` et un `error.tsx` dans sa zone ;
- chaque fonction exportée de `src/lib/dal` prend un `AccessContext` en premier argument ;
- chaque Server Action appelle un schéma Zod avant le DAL ;
- pour chaque permission de 04 §3, un test vérifie qu'un rôle refusé reçoit 403 et qu'un
  non-membre reçoit 404.

### Revue de PR

1. L'agent ouvre la PR avec le modèle (`.github/pull_request_template.md`) : fiche liée,
   documents mis à jour, migrations, permissions touchées, tags de cache invalidés, captures.
2. Revue automatique par Claude (correction, sécurité, respect de `AGENTS.md` et de ce dossier).
3. L'agent corrige les remarques ; la CI repasse.
4. Vers `dev` : l'agent fusionne en squash quand la CI est verte (brief du propriétaire,
   `docs/tasks/PROMPT-agent-saas.md`), puis contrôle le résultat sur dev.tiekmoi.com. Vers `main` :
   seul le propriétaire décide ; un agent ne fusionne ni ne déploie jamais en production sans son accord.

### Dépendances

Versions épinglées (fin des `latest`), un seul gestionnaire de paquets (Q5), Renovate
groupé par semaine ; les mises à jour de patch passent si la CI est verte, les mineures et
majeures sont relues.

## 6. Secrets

| Secret | Où | Usage | Statut |
|---|---|---|---|
| `CLOUDFLARE_API_TOKEN` | GitHub (dépôt, utilisé par `preview`, `dev`, `production`) | Déploiement Workers + Custom Domains (+ D1/Analytics à venir) | **En place** |
| `CLOUDFLARE_ACCOUNT_ID` | GitHub (dépôt) | Idem | **En place** |
| `BETTER_AUTH_SECRET` | Secret du Worker, par environnement | Signature des sessions | Prévu (avec auth) |
| `TURNSTILE_SECRET` | Secret du Worker | Vérification CAPTCHA | Prévu (avec auth) |
| `ANALYTICS_SQL_TOKEN` | Secret du Worker | Lecture SQL d'Analytics Engine par le cron | Prévu (avec analytics) |
| `ANTHROPIC_API_KEY` ou app GitHub Claude | GitHub | Revue IA | Optionnel |

Les environnements GitHub `preview`, `dev` (branche `dev` uniquement) et `production`
(branche `main` uniquement) sont configurés. Aucun secret dans le dépôt ; `.env*` reste ignoré par git.

## 7. Déploiement, observabilité, retour arrière

- Déploiement (workflows `.github/workflows/ci.yml`, `deploy-dev.yml`, `deploy-production.yml`) : `bunx vinext-cloudflare deploy --env dev` (dev) et `bunx vinext-cloudflare deploy` / `cf workers versions create --prebuilt` + `cf workers deployments create --strategy percentage` (production) avec `CLOUDFLARE_API_TOKEN` et `CLOUDFLARE_ACCOUNT_ID`. Previews par PR vers `dev` : `bunx vinext-cloudflare previews deploy --preview-name pr-<N> --mode dev` (déploie une preview sous `tiekmoi-dev` sans toucher la production).
- Domaines : `dev.tiekmoi.com` déclaré sur le mode `dev` (`tiekmoi-dev`) et `tiekmoi.com` + `www.tiekmoi.com` déclarés sur la production (`tiekmoi`) dans `cloudflare.config.ts` (D-019). **Prérequis DNS (D-025)** : supprimer tout ancien enregistrement `A`, `AAAA` ou `CNAME` géré en externe sur ces hôtes avant le déploiement (en conservant les `TXT` et `MX`), sinon Cloudflare échoue avec l'erreur `[code: 100117]`.
- Mise en production progressive par versions de Worker (10 % → smoke → 100 %, rollback automatique si le smoke échoue à 10 %). Retour arrière manuel possible à tout moment via `Deploy Production` (`workflow_dispatch` avec `rollback_version_id`).
- Observabilité : `observability` activé dans `cloudflare.config.ts`, `instrumentation.ts`
  (`onRequestError`) pour journaliser les erreurs serveur ; alertes sur le taux de 5xx et le
  p75 TTFB de `/b/*`.
- Préchauffage du cache après déploiement : `--traffic-aware-warm-cache` dès que le domaine
  personnalisé a du trafic.

## 8. Définition de « terminé »

Une tâche est terminée quand : ses critères d'acceptation passent, ses tests négatifs
d'autorisation existent, `bun run check` est vert, la preview fonctionne, la documentation
concernée est à jour, et la PR est fusionnée dans `dev` puis contrôlée sur dev.tiekmoi.com. La check-list complète est dans
[`../agents/README.md`](../agents/README.md) §6.
