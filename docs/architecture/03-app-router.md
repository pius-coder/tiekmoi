# 03 — Architecture App Router

Ce document projette tiekMoi sur les conventions du playground vinext. Chaque convention
du playground a un usage précis dans tiekMoi. Aucune n'est utilisée « pour la démonstration ».

## 1. Conventions du playground → usage dans tiekMoi

| Convention (playground) | Ce qu'elle garantit | Usage dans tiekMoi |
|---|---|---|
| **Nested Layouts** | Le layout persiste, garde son état et ne se re-rend pas à la navigation | Coquille de l'espace client (barre latérale, sélecteur d'espace), onglets de l'éditeur de page. **Conséquence : aucun contrôle d'accès ne repose sur un layout seul** (04). |
| **Route Groups** `(group)` | Organiser sans changer l'URL, sortir d'un layout partagé | `(marketing)`, `(auth)`, `(public)`, `(dashboard)`, `(ops)` : cinq coquilles visuelles distinctes sous une seule racine |
| **Parallel Routes** `@slot` | Plusieurs zones naviguent indépendamment | Tableau de bord analytics : `@traffic`, `@actions`, `@sources`, chacun avec ses onglets et son propre `loading.tsx` |
| **Intercepting Routes** `(.)` | Ouvrir une URL en modale pendant la navigation, page complète au chargement direct | Galerie publique (`@modal/(.)photo/[index]`), création de page (`@modal/(.)new`), aperçu d'un QR code |
| **loading.tsx** | Fallback immédiat, navigation instantanée vers une route dynamique | Toutes les routes du tableau de bord et de la console opérateur |
| **error.tsx** | Erreur contenue au segment, le reste reste utilisable, bouton de reprise | EN PLACE : racine, `(marketing)`, `/b/` (`src/features/errors/`, D-043). Un `error.tsx` par zone ; un par slot analytics, pour qu'une requête en échec ne vide pas tout le tableau de bord |
| **not-found.tsx** + `notFound()` | Fallback de segment. Sous un `loading.tsx`, la réponse part en 200 : vérifier l'existence dans le `layout.tsx` du segment (D-043) | Page publique absente ou dépubliée ; espace auquel l'utilisateur n'appartient pas (404, pas 403) |
| `forbidden.tsx` / `unauthorized.tsx` | Fallbacks 403 / 401 (supportés par vinext) | 403 : rôle insuffisant dans un espace dont on est membre. 401 : session absente sur une action. EN PLACE à la racine ; vérifié : vinext sert les codes 401 et 403 sans option. |
| **Cached Routes** (`'use cache'` en tête de fichier) | Segment prérendu, servi depuis le CDN | Pages vitrine `(marketing)` |
| **Cached Components** | Un composant RSC mis en cache selon ses props | Blocs publics lourds et stables : galerie, horaires |
| **Cached Functions** | Résultat d'une fonction en cache, invalidable par `cacheTag` | `getPublishedPage(slug)` avec `cacheTag('page:'+id)` ; invalidé par `revalidateTag` à chaque publication |
| **Remote Cache** (`'use cache: remote'`) | Cache en contexte dynamique, après `cookies()` / `connection()` | KPIs d'un espace : agrégats lus après la session, `cacheTag('kpi:'+workspaceId)`, `cacheLife('minutes')` |
| **Private Cache** (`'use cache: private'`) | Données propres à l'utilisateur, préchargées, jamais persistées | Hors lancement. vinext ne l'implémente que partiellement ; le tableau de bord reste dynamique avec `<Suspense>`. |
| **useLinkStatus** | Indicateur d'attente sur un `<Link>` | Liens de la barre latérale et onglets de l'éditeur : indicateur discret en `position: absolute`, délai d'environ 150 ms |
| **View Transitions** | Animation entre deux vues liées | Vignette de galerie → photo plein écran ; carte de page dans la liste → éditeur |
| **Client Context** | Un provider client haut dans l'arbre, lu sous des Server Components | `ThemeProvider` (racine), `WorkspaceProvider` (espace courant, rôle, permissions), `EditorProvider` (brouillon, autosave) |

## 2. Arborescence cible

`app/` ne contient que des fichiers de route minces. La logique vit dans `src/features/` et
`src/lib/` (section 5).

`app/` ne contient **que des fichiers de route** (D-044) : les composants, textes, styles et tests vivent dans
`src/`, et `bun run check:arch` le vérifie. Ce qui n'est pas marqué « EN PLACE » ou « PROVISOIRE » est la cible.

```text
app/
├── layout.tsx                     # <html lang="fr">, polices, ThemeProvider, Toaster
├── global-error.tsx · error.tsx          # EN PLACE : textes dans src/features/errors/content.ts
├── not-found.tsx · forbidden.tsx · unauthorized.tsx  # EN PLACE
├── design/{page,erreurs/page,erreurs/[etat]/page}.tsx  # EN PLACE : catalogues du kit et des erreurs (noindex)
├── robots.ts · sitemap.ts · manifest.ts   # SEO (10)
├── llms.txt/route.ts              # EN PLACE : résumé pour les moteurs de réponse (10)
│
├── (marketing)/                   # site vitrine — 'use cache' (Cached Routes)
│   ├── layout.tsx                 # en-tête + pied de page vitrine
│   ├── page.tsx                   # /
│   ├── tarifs/page.tsx                    # EN PLACE : plan gratuit (D-015), Pro en liste d'attente
│   ├── exemples/page.tsx
│   ├── outils/{page,[outil]/page}.tsx     # EN PLACE : QR, lien WhatsApp, carte QR (10)
│   ├── secteurs/{page,[secteur]/page}.tsx # EN PLACE : contenu dans src/content/secteurs.ts (D-035)
│   ├── guides/{page,[slug]/page}.tsx      # EN PLACE : contenu dans src/content/guides.ts
│   ├── comparatifs/{page,[slug]/page}.tsx # EN PLACE : contenu dans src/content/comparatifs.ts
│   └── legal/[doc]/page.tsx               # EN PLACE : confidentialite, mentions, conditions (noindex)
│
├── (auth)/                        # carte centrée, aucune navigation
│   ├── layout.tsx                 # redirige vers /app si une session existe
│   ├── connexion/page.tsx         # PROVISOIRE : liste d'attente, puis T-002
│   ├── inscription/page.tsx       # PROVISOIRE : liste d'attente, puis T-002 (Turnstile)
│   ├── mot-de-passe-oublie/page.tsx
│   ├── reinitialiser/page.tsx     # ?token=
│   ├── verifier-email/page.tsx
│   └── invitation/[token]/page.tsx
│
├── (public)/                      # pages des établissements, sans chrome tiekMoi
│   ├── b/not-found.tsx · b/error.tsx  # EN PLACE : au-dessus de [slug], couvrent son layout
│   ├── b/[slug]/
│   │   ├── layout.tsx             # EN PLACE : existence du commerce (404) ; ensuite slot @modal
│   │   ├── page.tsx               # getPublishedPage() en cache + îlots client
│   │   ├── loading.tsx
│   │   ├── opengraph-image.tsx    # À vérifier : next/og s'appuie sur resvg
│   │   ├── photo/[index]/page.tsx # photo plein écran (chargement direct)
│   │   ├── @modal/
│   │   │   ├── default.tsx        # null
│   │   │   └── (.)photo/[index]/page.tsx
│   │   └── signaler/page.tsx      # formulaire de signalement (Turnstile)
│   └── s/[code]/route.ts          # lien court : événement + 302
│
├── (dashboard)/app/               # espace client — dynamique, session requise
│   ├── layout.tsx                 # garde de session, coquille, WorkspaceProvider
│   ├── loading.tsx · error.tsx
│   ├── page.tsx                   # redirige vers le dernier espace utilisé
│   ├── bienvenue/page.tsx         # onboarding : créer l'espace et la première page
│   ├── compte/
│   │   ├── page.tsx               # profil
│   │   └── securite/page.tsx      # mot de passe, sessions actives, révocation
│   └── [workspace]/               # slug d'espace
│       ├── layout.tsx             # appartenance vérifiée → notFound() sinon
│       ├── page.tsx               # vue d'ensemble : KPIs de l'espace
│       ├── pages/
│       │   ├── page.tsx           # liste des pages
│       │   ├── new/page.tsx       # création (page complète)
│       │   ├── @modal/
│       │   │   ├── default.tsx
│       │   │   └── (.)new/page.tsx
│       │   └── [pageId]/
│       │       ├── layout.tsx     # onglets, EditorProvider, aperçu mobile
│       │       ├── page.tsx       # Contenu
│       │       ├── apparence/page.tsx
│       │       ├── horaires/page.tsx
│       │       ├── galerie/page.tsx
│       │       ├── partage/page.tsx   # QR, liens courts, UTM
│       │       └── statistiques/      # parallel routes
│       │           ├── layout.tsx     # reçoit traffic, actions, sources
│       │           ├── page.tsx
│       │           ├── @traffic/{page,loading,error,default}.tsx
│       │           ├── @actions/{page,loading,error,default}.tsx
│       │           └── @sources/{page,loading,error,default}.tsx
│       ├── medias/page.tsx        # bibliothèque et quota
│       ├── membres/page.tsx       # rôles, invitations (owner/admin)
│       └── parametres/
│           ├── page.tsx           # nom, slug, transfert, suppression
│           └── forfait/page.tsx   # plan et quotas (facturation plus tard)
│
├── (ops)/admin/                   # console opérateur — rôle plateforme requis
│   ├── layout.tsx                 # garde : user.role ∈ {support, moderator, superadmin}
│   ├── loading.tsx · error.tsx · forbidden.tsx
│   ├── page.tsx                   # KPIs plateforme
│   ├── utilisateurs/{page,[id]/page}.tsx
│   ├── espaces/{page,[id]/page}.tsx
│   ├── pages/{page,[id]/page}.tsx
│   ├── signalements/{page,[id]/page}.tsx
│   ├── flags/page.tsx             # superadmin
│   └── audit/page.tsx
│
└── api/                           # uniquement ce qui ne peut pas être une Server Action
    ├── waitlist/route.ts          # EN PLACE : POST, liste d'attente du lancement (RG-20)
    ├── auth/[...all]/route.ts     # handler Better Auth
    ├── e/route.ts                 # beacon d'événements publics (sendBeacon)
    ├── media/route.ts             # upload multipart → contrôle → R2
    ├── media/[key]/route.ts       # lecture R2 (+ binding Images)
    ├── qr/[code]/route.ts         # QR en SVG/PNG
    └── vcard/[slug]/route.ts      # fichier .vcf

proxy.ts                           # middleware Next.js 16 (section 4)
```

`app/(marketing)/page.tsx` produit `/`. Les groupes ne se chevauchent pas : chaque URL n'a
qu'une seule page.

## 3. Rendu et cache par zone

| Zone | Rendu | Cache | Invalidation |
|---|---|---|---|
| `(marketing)` | Statique | `'use cache'` sur le fichier, `cacheLife('days')` | Déploiement |
| `(public)/b/[slug]` | Coquille en cache + îlots client | `getPublishedPage(slug)` en `'use cache'`, `cacheTag('page:'+id)`, `cacheTag('slug:'+slug)` | `revalidateTag` dans les actions publier, dépublier, modifier, suspendre |
| `(public)/s/[code]` | Route handler | Lookup en `'use cache'`, `cacheTag('link:'+code)` | Action de modification du lien |
| `(auth)` | Dynamique | Aucun | — |
| `(dashboard)/app` | Dynamique (cookies), streaming par `<Suspense>` et `loading.tsx` | KPIs en `'use cache: remote'`, `cacheLife('minutes')` | `cacheTag('kpi:'+workspaceId)` après l'agrégation horaire |
| `(ops)/admin` | Dynamique | Aucun (données de modération toujours fraîches) | — |

Points de vigilance :

1. **Pas de `headers()` dans le chemin des pages publiques.** Sociolink lisait `headers()`
   pour l'origine, ce qui rendait toute mise en cache impossible. L'origine vient de la
   variable `SITE_URL` (`https://tiekmoi.com`).
2. **Le statut « ouvert maintenant » est un îlot client** (`<OpenNow hours tz>`). Il est
   calculé dans le fuseau du visiteur, donc le HTML en cache ne dépend pas de l'heure.
3. **Le comptage de vue est un îlot client** (`<ViewBeacon pageId>`) qui appelle `/api/e`.
   La page en cache n'écrit jamais en base.
4. **À vérifier dans vinext** : `'use cache'` et `cacheTag` avec `kvDataAdapter()`, et la
   purge CDN par `revalidateTag` avec `workersCacheCdnAdapter()`. Si l'un des deux échoue,
   repli sur `export const revalidate = 300` (ISR) pour `/b/[slug]`.

## 4. `proxy.ts` (middleware)

Il s'exécute à chaque requête. Il reste léger et sans accès à la base.

| Rôle | Détail |
|---|---|
| Hôte canonique | `www.tiekmoi.com` → 301 `tiekmoi.com` |
| En-têtes de sécurité | CSP, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors 'none'` (sauf `/b/*` si l'intégration en iframe est voulue) |
| Garde optimiste | Sans cookie de session sur `/app/*` ou `/admin/*` → redirection vers `/connexion?next=`. Ce n'est **pas** le contrôle d'accès : il est refait dans le DAL (04). |
| `noindex` | `X-Robots-Tag: noindex` sur `/app`, `/admin`, `/s`, `/api` |

## 5. Organisation du code hors `app/`

```text
src/features/                  # un dossier par module (01)
  pages/
    src/components/            # composants propres au module (RSC par défaut)
    actions.ts             # 'use server' : valide (zod) → autorise → DAL → revalidateTag
    queries.ts             # lectures, avec 'use cache' quand c'est public
    schema.ts              # schémas zod partagés formulaire / action
  workspaces/  media/  links/  analytics/  moderation/  auth/
src/components/
  ui/                      # UI Kit (Base UI + tokens), sans logique métier (08)
  layout/                  # coquilles : Sidebar, Topbar, PublicShell
src/lib/
  db/schema.ts             # schéma Drizzle = MPD (05)
  db/client.ts             # drizzle(env.DB)
  dal/                     # SEUL accès à la base, scope espace obligatoire (04)
  auth/                    # instance Better Auth, getSession(), requireRole()
  cache-tags.ts            # fabrique unique des tags : tags.page(id), tags.kpi(ws)…
  analytics/               # writeEvent(), requêtes SQL Analytics Engine
  security/                # urlSafe(), rateLimit(), turnstile()
  env.ts                   # lecture typée des variables et bindings
migrations/                # SQL généré par drizzle-kit, appliqué par la CI (09)
```

Règles de dépendance (vérifiées en revue, voir le diagramme de paquets en 06) :
`app → features → (components, lib)` ; `src/components/ui` n'importe rien de `features` ni de
`src/lib/dal` ; seul `src/lib/dal` importe `src/lib/db`.

## 6. Mots réservés pour les slugs

Un slug de page ou d'espace ne peut pas valoir un segment de premier niveau ni un mot
réservé : `b`, `s`, `app`, `admin`, `api`, `connexion`, `inscription`, `tarifs`, `exemples`,
`legal`, `bienvenue`, `compte`, `media`, `medias`, `new`, `static`, `_next`, `assets`,
`www`, `support`, `aide`, `blog`, `tiekmoi`, `outils`, `secteurs`, `guides`, `comparatifs`,
`villes`. La liste vit dans `src/lib/security/reserved.ts`
et un test vérifie qu'elle couvre chaque dossier de premier niveau de `app/`.
