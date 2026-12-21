# 02 — Stack technique

## Couches

| Couche | Choix | Statut | Pourquoi | Alternative écartée |
|---|---|---|---|---|
| Framework | vinext (App Router Next.js 16 sur Vite 8), React 19 | **Décidé** | Choix du propriétaire, intégration native Workers | Next.js + OpenNext |
| Hébergement | Cloudflare Workers, config typée `cf` (`cloudflare.config.ts`) | **Décidé** | D-001 | Wrangler legacy |
| Langage | TypeScript strict, ESM | **Décidé** | Déjà configuré | — |
| Style | Tailwind CSS v4 | **Décidé** | Déjà configuré | CSS maison de Sociolink (3 000 lignes) |
| UI Kit | Base UI (primitives) + composants maison inspirés de shadcn/ui + lucide-react | **Décidé** (Base UI) / Proposé (reste) | Voir 08 | Radix (choix du propriétaire : Base UI) |
| Base de données | Cloudflare D1 (SQLite) | Proposé (Q1) | Binding natif, pas de réseau ni de pool, gratuit au lancement, migrations intégrées | Postgres Neon via Hyperdrive : plus riche (RLS, jsonb), mais un service et un coût de plus |
| ORM | Drizzle ORM + drizzle-kit | Proposé | Compatible workerd et D1, schéma typé, migrations SQL lisibles | Prisma (moteur plus lourd sur Workers) |
| Auth | Better Auth, plugins `organization` et `admin` | Proposé (Q2) | Sessions en base révocables, organisations, membres, invitations, rôles et bannissement déjà fournis. Fonctionne sur D1 via Drizzle. | Auth maison (dette de sécurité de Sociolink) |
| Validation | Zod, partagé entre formulaires et Server Actions | Proposé | Un seul schéma par entité | Valibot |
| Médias | R2 (bucket privé) + binding Images existant | Proposé | Stockage objet natif, transformation à la volée sans `sharp` | Disque local (impossible sur Workers) |
| Cache de données | KV via `kvDataAdapter()` de `@vinext/cloudflare` | Proposé, **à vérifier** | Backend recommandé par vinext pour `"use cache"` | Cache mémoire (perdu entre isolates) |
| Cache de pages | `workersCacheCdnAdapter()` | Proposé, **à vérifier** | ISR servi depuis le cache Workers, purge par tag | — |
| Analytics | Workers Analytics Engine + agrégats quotidiens en D1 | Proposé | Écriture sans latence, sans cookie, 90 jours de rétention, requêtes SQL | Compteur en base (perte d'incréments, pas d'UTM) |
| Anti-abus | Binding Rate Limiting + Turnstile | Proposé | Limites partagées entre isolates, CAPTCHA sans traceur | Limiteur en mémoire |
| Email | Cloudflare Email Service (binding `sendEmail`) | Proposé (Q3) | Natif. Resend si la délivrabilité ou l'API ne suffit pas. | — |
| Tâches planifiées | Cron Triggers (`scheduled`) | Proposé | Agrégation analytics, purge des suppressions | — |
| Tests | Vitest (pool Workers) + Playwright | Proposé | Tests dans `workerd`, E2E sur preview | Jest |
| Lint / format | oxlint + Prettier | Proposé | `vinext lint` délègue à oxlint, rapide | ESLint seul |

## Bindings Cloudflare prévus

L'ajout de chaque binding passe par la skill `cloudflare-deploy` et demande l'accord du
propriétaire (règle « Ask First » de `AGENTS.md`).

| Binding | Type | Usage | Existe déjà |
|---|---|---|---|
| `ASSETS` | assets | Fichiers statiques | Oui |
| `IMAGES` | images | Redimensionnement à la volée | Oui |
| `DB` | d1 | Données métier | Non |
| `MEDIA` | r2 | Images envoyées par les clients | Non |
| `VINEXT_KV_CACHE` | kv | Cache `"use cache"` | Non |
| `EVENTS` | analyticsEngineDataset | Événements de visite | Non |
| `RL_AUTH`, `RL_PUBLIC` | rateLimit | Limites login/inscription et beacon public | Non |
| `EMAIL` | sendEmail | Emails transactionnels | Non |
| `scheduled` | cron | `0 * * * *` agrégation, `0 3 * * *` purge | Non |
| Secrets | secret | `BETTER_AUTH_SECRET`, `TURNSTILE_SECRET`, `ANALYTICS_SQL_TOKEN` | Non |

Domaine : `domains: ["tiekmoi.com"]` sur le Worker dans `cloudflare.config.ts` (Ask First).

## Contraintes du runtime (rappel de `AGENTS.md`)

- Aucun binaire natif Node (`sharp`, `resvg`, `@napi-rs/*`). Le hachage de mot de passe
  doit être en JS pur ou WebCrypto : Better Auth utilise scrypt en JS pur.
- Aucun état par requête dans une variable de module. Le client Drizzle se crée à partir de
  `env.DB` (importé de `cloudflare:workers`), qui est stable par isolate. L'utilisateur
  courant se lit toujours depuis la requête.
- `"use cache"` n'est que partiellement implémenté par vinext : chaque usage doit être validé
  par `npm run build` puis `npm run start` (règle de `app/AGENTS.md`).

## Dette constatée dans le scaffold

| Constat | Risque | Correction proposée |
|---|---|---|
| Toutes les dépendances sont en `latest` | Builds non reproductibles, cassure silencieuse | Épingler les versions exactes, mises à jour par Renovate (09) |
| `bun.lock` présent, `packageManager: npm`, README qui cite pnpm | Trois verrous possibles, CI ambiguë | Un seul gestionnaire (Q5), supprimer les autres verrous |
| Worker et paquet nommés `tchekme`, dépôt et domaine `tiekmoi` | Confusion entre environnements | Renommer avant le premier déploiement (Q6) |
| `README.md` générique de create-vinext-app | Agents mal orientés | Remplacer par une présentation tiekmoi qui renvoie à ce dossier |
