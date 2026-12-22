# 06 — Modèles UML

Diagrammes en Mermaid, rendus par GitHub. Ils décrivent la cible ; le code s'y conforme et
toute divergence met d'abord ce document à jour.

## 1. Cas d'utilisation

```mermaid
flowchart LR
  V(["👤 Visiteur"])
  U(["👤 Utilisateur<br/>(membre d'un espace)"])
  O(["👤 Opérateur"])
  C(["⏱ Cron"])

  subgraph T["tiekMoi"]
    direction TB
    subgraph PUB["Public"]
      UC1(["Consulter une page"])
      UC2(["Contacter : WhatsApp, appel, itinéraire, site"])
      UC3(["Scanner un QR / suivre un lien court"])
      UC4(["Enregistrer la vCard"])
      UC5(["Signaler une page"])
    end
    subgraph APP["Espace client"]
      UC10(["S'inscrire / se connecter"])
      UC11(["Créer un espace"])
      UC12(["Créer et éditer une page"])
      UC13(["Publier / dépublier"])
      UC14(["Gérer les médias"])
      UC15(["Créer liens courts et QR"])
      UC16(["Consulter les statistiques"])
      UC17(["Inviter et gérer les membres"])
      UC18(["Transférer / supprimer l'espace"])
      UC19(["Gérer ses sessions"])
    end
    subgraph OPS["Console opérateur"]
      UC20(["Traiter un signalement"])
      UC21(["Suspendre page ou compte"])
      UC22(["Consulter les KPIs plateforme"])
      UC23(["Gérer flags et plans"])
      UC24(["Consulter l'audit"])
    end
    subgraph SYS["Système"]
      UC30(["Agréger les statistiques"])
      UC31(["Purger les suppressions"])
    end
  end

  V --- UC1 & UC2 & UC3 & UC4 & UC5
  U --- UC10 & UC11 & UC12 & UC13 & UC14 & UC15 & UC16 & UC17 & UC18 & UC19
  O --- UC20 & UC21 & UC22 & UC23 & UC24
  C --- UC30 & UC31
  UC12 -.->|"«include» autorisation"| UC10
  UC13 -.->|"«extend» invalidation du cache"| UC1
```

Les cas `UC12` à `UC18` sont soumis à la matrice de permissions de 04 §3.

## 2. Diagramme de déploiement et de composants

```mermaid
flowchart TB
  subgraph Client["Navigateur / téléphone"]
    B["HTML + RSC payload<br/>îlots client : OpenNow, ViewBeacon,<br/>éditeur, graphiques"]
  end

  subgraph Edge["Cloudflare — zone tiekmoi.com"]
    CDN["Cache Workers<br/>(workersCacheCdnAdapter)"]
    subgraph W["Worker tiekmoi (vinext)"]
      PX["proxy.ts<br/>hôte, en-têtes, garde optimiste"]
      RSC["Rendu RSC / SSR<br/>app/**/page.tsx"]
      SA["Server Actions<br/>src/features/*/actions.ts"]
      RH["Route handlers<br/>/api/*, /s/[code]"]
      CRON["scheduled()<br/>agrégation, purge"]
      DAL["src/lib/dal<br/>autorisation + scope espace"]
      AUTH["src/lib/auth<br/>Better Auth"]
    end
    D1[("D1<br/>DB")]
    R2[("R2<br/>MEDIA")]
    KV[("KV<br/>VINEXT_KV_CACHE")]
    AE[("Analytics Engine<br/>EVENTS")]
    IMG["Images<br/>IMAGES"]
    RL["Rate Limiting<br/>RL_AUTH, RL_PUBLIC"]
    TS["Turnstile"]
    EM["Email<br/>EMAIL"]
  end

  B -->|HTTPS| CDN --> PX --> RSC & SA & RH
  RSC --> DAL
  SA --> AUTH & DAL
  RH --> AUTH & DAL
  CRON --> AE & DAL
  DAL --> D1
  RSC -.->|"use cache"| KV
  RH --> R2 & IMG & AE & RL
  SA --> RL & TS & EM & R2
  SA -.->|"revalidateTag()"| CDN & KV
```

## 3. Diagramme de paquets (règles de dépendance)

```mermaid
flowchart LR
  app["app/<br/>routes minces"] --> features["src/features/*<br/>actions, queries, composants"]
  app --> layout["src/components/layout"]
  features --> ui["src/components/ui<br/>UI Kit"]
  features --> dal["src/lib/dal"]
  features --> sec["src/lib/security"]
  features --> tags["src/lib/cache-tags"]
  layout --> ui
  dal --> db["src/lib/db<br/>Drizzle"]
  dal --> authz["src/lib/auth"]
  features --> an["src/lib/analytics"]
  ui -.->|"✗ interdit"| dal
  app -.->|"✗ interdit"| db
```

Interdits vérifiables par lint (règle d'import) : `src/components/ui` → `src/lib/*` ou `src/features/*` ;
`app` ou `features` → `src/lib/db` ; tout fichier `"use client"` → `src/lib/dal`, `src/lib/db`,
`src/lib/auth`.

## 4. Arbre de composants

### 4.1 Page publique `/b/[slug]`

```mermaid
flowchart TB
  L["b/[slug]/layout.tsx · RSC<br/>thème (accent), slot @modal"]
  P["page.tsx · RSC<br/>getPublishedPage(slug) 'use cache'"]
  L --> P
  L --> MO["@modal/(.)photo/[index] · RSC<br/>PhotoDialog (client)"]
  P --> HE["PublicHero · RSC<br/>bannière, logo, nom, accroche"]
  P --> ON["OpenNow · client<br/>statut dans le fuseau du visiteur"]
  P --> AC["ActionBar · RSC<br/>WhatsApp, appel, itinéraire, site"]
  P --> GA["Gallery · RSC 'use cache'<br/>Link → photo/[index] + ViewTransition"]
  P --> HO["HoursTable · RSC"]
  P --> MAP["MapEmbed · RSC<br/>iframe d'un hôte autorisé"]
  P --> SO["SocialLinks · RSC"]
  P --> DK["TopBar et OrderDock · client<br/>partager, vCard, QR, commande"]
  P --> VB["ViewBeacon · client<br/>sendBeacon('/api/e')"]
  AC --> TR["TrackedLink · client<br/>événement action_click"]
```

### 4.2 Espace client

```mermaid
flowchart TB
  AL["app/layout.tsx · RSC<br/>getSession() → redirect si absent"]
  AL --> WS["[workspace]/layout.tsx · RSC<br/>requireMember() → notFound()"]
  WS --> WP["WorkspaceProvider · client<br/>espace, rôle, permissions"]
  WP --> SB["Sidebar · client<br/>Link + useLinkStatus"]
  WP --> TB["Topbar · RSC<br/>WorkspaceSwitcher (client), UserMenu (client)"]
  WP --> CH["{children}"]
  CH --> ED["pages/[pageId]/layout.tsx · RSC<br/>EditorProvider (client) + PhonePreview (client)"]
  CH --> STL["statistiques/layout.tsx · RSC<br/>@traffic · @actions · @sources"]
  STL --> K1["Suspense → KpiCards · RSC 'use cache: remote'"]
  STL --> K2["Suspense → TrafficChart · client (données en props)"]
```

## 5. Diagramme de classes (domaine et services)

```mermaid
classDiagram
  direction LR
  class User {
    +id: string
    +email: string
    +role: PlatformRole
    +banned: boolean
  }
  class Organization {
    +id: string
    +slug: string
    +planCode: string
    +deletedAt?: Date
  }
  class Member {
    +role: WorkspaceRole
    +can(p: Permission) boolean
  }
  class Page {
    +id: string
    +slug: string
    +status: PageStatus
    +isPublic() boolean
    +publish()
    +unpublish()
  }
  class OpeningHours {
    +day: int
    +slot: int
    +opens: string
    +closes: string
  }
  class Media {
    +r2Key: string
    +mime: ImageMime
    +bytes: number
  }
  class ShortLink {
    +code: string
    +channel: Channel
    +utm: Utm
    +resolve() URL
  }
  class Report {
    +reason: ReportReason
    +status: ReportStatus
  }
  class Plan {
    +code: string
    +limits: Limits
  }

  User "1" -- "0..*" Member
  Organization "1" -- "1..*" Member
  Organization "0..*" --> "1" Plan
  Organization "1" *-- "0..*" Page
  Organization "1" *-- "0..*" Media
  Page "1" *-- "0..14" OpeningHours
  Page "0..*" o-- "0..12" Media : galerie
  Page "1" *-- "0..*" ShortLink
  Page "1" -- "0..*" Report

  class AccessContext {
    +user: User
    +member?: Member
    +require(p: Permission)
  }
  class PagesDal {
    +list(ctx, wsId) Page[]
    +get(ctx, wsId, pageId) Page
    +update(ctx, wsId, pageId, patch) Page
    +publish(ctx, wsId, pageId)
  }
  class QuotaService {
    +assert(ws, resource, delta)
  }
  class AnalyticsService {
    +write(event: TrackedEvent)
    +aggregate(hour)
    +kpis(wsId, range) Kpis
  }
  class CacheTags {
    +page(id) string
    +slug(s) string
    +kpi(wsId) string
    +link(code) string
  }
  PagesDal ..> AccessContext : exige
  PagesDal ..> QuotaService
  PagesDal ..> CacheTags : revalidateTag
  AnalyticsService ..> CacheTags
```

## 6. Diagrammes de séquence

### 6.1 Inscription et onboarding

```mermaid
sequenceDiagram
  actor U as Utilisateur
  participant F as (auth)/inscription
  participant A as /api/auth (Better Auth)
  participant RL as RL_AUTH
  participant TS as Turnstile
  participant DB as D1
  participant EM as EMAIL
  U->>F: email, mot de passe, jeton Turnstile
  F->>A: signUp
  A->>RL: limit(ip, email)
  A->>TS: verify(jeton)
  A->>DB: INSERT user, account
  A->>EM: lien de vérification
  A-->>U: cookie de session → /app/bienvenue
  U->>F: nom de l'établissement
  F->>DB: action createWorkspace : organization + member(owner) + page(draft)
  F-->>U: /app/{ws}/pages/{id}
```

### 6.2 Publication et invalidation du cache

```mermaid
sequenceDiagram
  actor E as Éditeur
  participant SA as action publishPage
  participant DAL as PagesDal
  participant DB as D1
  participant AU as audit_log
  participant C as Cache (KV + CDN)
  E->>SA: publish(wsId, pageId)
  SA->>SA: zod.parse(entrée)
  SA->>DAL: publish(ctx, wsId, pageId)
  DAL->>DAL: ctx.require('page.publish') sinon 403
  DAL->>DB: SELECT … WHERE id=? AND organization_id=?
  DAL->>DAL: email vérifié ? contenu minimal ?
  DAL->>DB: UPDATE page SET status='published'
  DAL->>AU: page.publish
  SA->>C: revalidateTag(page:id), revalidateTag(slug:s)
  SA-->>E: état mis à jour (useActionState)
```

### 6.3 Visite d'une page publique

```mermaid
sequenceDiagram
  actor V as Visiteur
  participant CDN as Cache Workers
  participant W as Worker (RSC)
  participant KV as KV
  participant DB as D1
  participant API as /api/e
  participant AE as Analytics Engine
  V->>CDN: GET /b/chez-paul
  alt en cache
    CDN-->>V: HTML
  else absent ou périmé
    CDN->>W: rendu
    W->>KV: getPublishedPage('chez-paul')
    KV-->>W: absent
    W->>DB: SELECT page publiée + horaires + galerie
    W->>KV: SET avec tags page:id, slug:chez-paul
    W-->>CDN: HTML + Cache-Tag
    CDN-->>V: HTML
  end
  V->>V: OpenNow calcule le statut localement
  V->>API: sendBeacon {page_view, pageId, src}
  API->>API: RL_PUBLIC, filtre bots
  API->>AE: writeDataPoint
  API-->>V: 204
```

### 6.4 Scan d'un QR code

```mermaid
sequenceDiagram
  actor V as Visiteur
  participant S as /s/[code]
  participant DB as D1 (en cache)
  participant AE as Analytics Engine
  V->>S: GET /s/K7QM2X
  S->>DB: lien actif, non expiré ?
  alt invalide
    S-->>V: 404 (ou 410 si page supprimée)
  else valide
    S->>AE: writeDataPoint(link_click, canal=qr, utm)
    S-->>V: 302 /b/chez-paul?utm_source=…&src=K7QM2X
  end
```

### 6.5 Agrégation horaire

```mermaid
sequenceDiagram
  participant C as Cron (0 * * * *)
  participant AE as Analytics Engine SQL API
  participant DB as D1
  participant K as Cache
  C->>AE: SELECT page, métrique, dimension, count() sur l'heure écoulée
  AE-->>C: lignes
  C->>DB: UPSERT stat_daily (batch)
  C->>K: revalidateTag(kpi:ws) pour chaque espace concerné
```

## 7. Diagrammes d'états

### 7.1 Cycle de vie d'une page

```mermaid
stateDiagram-v2
  state "Brouillon" as Draft
  state "Publiée" as Published
  state "Suspendue" as Suspended
  state "Supprimée" as Deleted
  [*] --> Draft : création
  Draft --> Published : publier [email vérifié, nom renseigné]
  Published --> Draft : dépublier
  Published --> Suspended : modérateur (signalement)
  Draft --> Suspended : modérateur
  Suspended --> Draft : levée de suspension
  Draft --> Deleted : supprimer
  Published --> Deleted : supprimer
  Deleted --> Draft : restaurer (moins de 30 j)
  Deleted --> [*] : purge à 30 j (médias, liens, stats)
  note right of Published : seule visible publiquement (RG-09)
  note right of Deleted : /b/{slug} répond 410
```

### 7.2 Invitation

```mermaid
stateDiagram-v2
  state "En attente" as Pending
  state "Acceptée" as Accepted
  state "Refusée" as Rejected
  state "Annulée" as Canceled
  state "Expirée" as Expired
  [*] --> Pending : invite(email, rôle)
  Pending --> Accepted : accepte [email correspond]
  Pending --> Rejected : refuse
  Pending --> Canceled : admin annule
  Pending --> Expired : 7 jours
  Accepted --> [*]
  Rejected --> [*]
  Canceled --> [*]
  Expired --> [*]
```

### 7.3 Signalement

```mermaid
stateDiagram-v2
  state "Ouvert" as Open
  state "Classé" as Dismissed
  state "Traité" as Actioned
  [*] --> Open : visiteur signale
  Open --> Dismissed : sans suite
  Open --> Actioned : page suspendue ou compte banni
  Dismissed --> [*]
  Actioned --> [*]
```
