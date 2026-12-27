# 02 — Stack technique

## Couches

| Couche | Choix | Statut | Pourquoi | Alternative écartée |
|---|---|---|---|---|
| Framework | vinext (App Router Next.js 16 sur Vite 8), React 19 | **Décidé** | Choix du propriétaire, intégration native Workers | Next.js + OpenNext |
| Hébergement | Cloudflare Workers, plan **Workers Paid** (5 $/mois, D-046), config typée `cf` (`cloudflare.config.ts`) | **Décidé** | D-001. Le plan gratuit limite à 10 ms de calcul par requête (un hachage scrypt en demande plus de 100) et n'envoie des emails qu'aux adresses vérifiées du compte. | Wrangler legacy |
| Langage | TypeScript strict, ESM | **Décidé** | Déjà configuré | — |
| Style | Tailwind CSS v4 | **Décidé** | Déjà configuré | CSS maison de Sociolink (3 000 lignes) |
| UI Kit | Base UI (`@base-ui/react`) + composants maison direction Ndop (`src/components/ui/`) + Mona Sans + Solar Icons (`@solar-icons/react`) | **Décidé, en place** | D-009, D-020 à D-023 ; voir 08 | Radix, lucide-react, Inter |
| Base de données | Cloudflare D1 (SQLite) | **Décidé** (Q1) | Binding natif, pas de réseau ni de pool, gratuit au lancement, migrations intégrées | Postgres Neon via Hyperdrive : plus riche (RLS, jsonb), mais un service et un coût de plus |
| ORM | Drizzle ORM + drizzle-kit | **En place** (D-046, T-001) | Compatible workerd et D1, schéma typé, migrations SQL lisibles | Prisma (moteur plus lourd sur Workers) |
| Auth | Better Auth, plugins `organization` et `admin` | **Décidé** (Q2) | Sessions en base révocables, organisations, membres, invitations, rôles et bannissement déjà fournis. Fonctionne sur D1 via Drizzle. | Auth maison (dette de sécurité de Sociolink) |
| Validation | Zod, partagé entre formulaires et Server Actions | **Approuvé** (D-046) | Un seul schéma par entité | Valibot |
| Médias | R2 (bucket privé) + binding Images existant | **Approuvé** (D-046), avec T-006 | Stockage objet natif, transformation à la volée sans `sharp` | Disque local (impossible sur Workers) |
| Cache de données | KV via `kvDataAdapter()` de `@vinext/cloudflare` | **Approuvé** (D-046), **à vérifier** | Backend recommandé par vinext pour `"use cache"` | Cache mémoire (perdu entre isolates) |
| Cache de pages | `workersCacheCdnAdapter()` | Proposé, **à vérifier** | ISR servi depuis le cache Workers, purge par tag | — |
| Analytics | Workers Analytics Engine + agrégats quotidiens en D1 | **Approuvé** (D-046), avec T-008 | Écriture sans latence, sans cookie, 90 jours de rétention, requêtes SQL | Compteur en base (perte d'incréments, pas d'UTM) |
| Anti-abus | Binding Rate Limiting + Turnstile | **Approuvé** (D-046), avec T-002 | Limites partagées entre isolates, CAPTCHA sans traceur | Limiteur en mémoire |
| Email | Cloudflare Email Service (binding `sendEmail`) | **Décidé** (Q3) | Natif | Resend |
| Tâches planifiées | Cron Triggers (`scheduled`) | **Approuvé** (D-046), avec T-008 | Agrégation analytics, purge des suppressions | — |
| Tests | Vitest : projet « interface » (`happy-dom`, Testing Library) et projet « d1 » (`*.d1.test.ts`, vraie D1 locale par Miniflare) ; Playwright pour l'E2E | **En place** (interface, D1) / Approuvé (E2E, avec T-017) | Interface en CI (D-023), contraintes et DAL contre `workerd` (D-047) | Jest ; `@cloudflare/vitest-pool-workers`, qui ne prend pas encore en charge Vitest 5 |
| Lint / format | oxlint (`--deny-warnings`) + Prettier + `scripts/check-architecture.ts` | **Décidé, en place** | D-019 ; bloquant dans `bun run check` et CI | ESLint seul |

## Bindings Cloudflare prévus

Le propriétaire a approuvé cette liste (D-046) ; chaque binding s'ajoute dans la fiche qui s'en
sert, avec la skill `cloudflare-deploy`. Tout autre service demande un nouvel accord (règle
« Ask First » de `AGENTS.md`).

| Binding | Type | Usage | Existe déjà |
|---|---|---|---|
| `ASSETS` | assets | Fichiers statiques | Oui |
| `IMAGES` | images | Redimensionnement à la volée | Oui |
| `DB` | d1 | Données métier : schéma complet (`src/lib/db/schema.ts`), dont `waitlist_entry` (D-034) | **Oui** (`tiekmoi-dev-db`, `tiekmoi-db`) |
| `MEDIA` | r2 | Images envoyées par les clients | Non |
| `VINEXT_KV_CACHE` | kv | Cache `"use cache"` | Non |
| `EVENTS` | analyticsEngineDataset | Événements de visite | Non |
| `RL_AUTH`, `RL_PUBLIC` | rateLimit | Limites login/inscription et beacon public | Non |
| `EMAIL` | sendEmail | Emails transactionnels | Non |
| `scheduled` | cron | `0 * * * *` agrégation, `0 3 * * *` purge | Non |
| Secrets | secret | `BETTER_AUTH_SECRET`, `TURNSTILE_SECRET`, `ANALYTICS_SQL_TOKEN` | Non |

Domaines déclarés dans `cloudflare.config.ts` (**en place**, D-019) : `dev.tiekmoi.com` en mode `dev` (`tiekmoi-dev`), et `tiekmoi.com` + `www.tiekmoi.com` en production (`tiekmoi`).

## Contraintes du runtime et du typage (rappel de `AGENTS.md` et `decisions.md`)

- Aucun binaire natif Node (`sharp`, `resvg`, `@napi-rs/*`). Le hachage de mot de passe
  doit être en JS pur ou WebCrypto : Better Auth utilise scrypt en JS pur.
- Aucun état par requête dans une variable de module. Le client Drizzle se crée à partir de
  `env.DB` (importé de `cloudflare:workers`), qui est stable par isolate. L'utilisateur
  courant se lit toujours depuis la requête.
- `"use cache"` n'est que partiellement implémenté par vinext : chaque usage doit être validé
  par `bun run build` puis `bun run start` (règle de `app/AGENTS.md`).
- `.cloudflare/types/index.d.ts` déclare `Element.append` (`HTMLRewriter`), qui masque
  `ParentNode.append` du DOM : utiliser `appendChild` dans le code client (D-027).
- `tsconfig.json` utilise `["vinext/types", "node"]` sans `@types/bun` : les scripts sous
  `scripts/` importent `node:child_process` (`spawnSync`), pas l'API globale `Bun` (D-027).
- `cloudflare.config.ts` (`cf/config`) exige Node.js 22.18+ : ne pas l'évaluer avec `bun -e` (D-031).

## Dette constatée dans le scaffold

| Constat | Risque | Correction |
|---|---|---|
| ~~Toutes les dépendances sont en `latest`~~ | — | **Corrigé** (D-019) : versions exactes épinglées, contrôle `check:arch`, `renovate.json` hebdomadaire vers `dev` |
| ~~`bun.lock` présent, `packageManager: npm`, README qui cite pnpm~~ | — | **Corrigé** : bun seul (Q5) |
| ~~Worker et paquet nommés `tchekme`~~ | — | **Corrigé** : renommés `tiekmoi` (Q6) |
| ~~`README.md` générique de create-vinext-app~~ | — | **Corrigé** |
