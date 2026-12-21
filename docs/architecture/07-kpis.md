# 07 — KPIs et analytics

## 1. Principes

- **Première partie, sans cookie, sans empreinte persistante.** Aucun script tiers.
- **Visiteur unique estimé par jour** : `hash(ip + user-agent + page + sel_du_jour)`. Le sel
  est stocké en KV, change chaque jour et est effacé ensuite. Aucun identifiant ne survit
  à la journée.
- **Écriture découplée** : les pages publiques sont en cache et n'écrivent jamais en base.
  Un îlot client envoie un beacon à `/api/e`, qui écrit dans Analytics Engine.
- **Lecture sur agrégats** : les tableaux de bord lisent `stat_daily` (D1), jamais les
  événements bruts.

## 2. Pipeline

```mermaid
flowchart LR
  V["Visiteur<br/>ViewBeacon, TrackedLink"] -->|sendBeacon| E["/api/e<br/>RL_PUBLIC, filtre bots"]
  Q["/s/[code]"] --> AE
  E --> AE[("Analytics Engine<br/>EVENTS · 90 j bruts")]
  SA["Server Actions<br/>événements produit"] --> AE
  CR["Cron horaire"] -->|SQL API| AE
  CR -->|UPSERT| ST[("D1 stat_daily<br/>13 mois")]
  CR -->|"revalidateTag(kpi:ws)"| K["Cache KPIs"]
  ST --> D["Tableaux de bord<br/>'use cache: remote'"]
  AE -.->|"requêtes ad hoc"| O["Console opérateur"]
```

Forme d'un point Analytics Engine :

| Champ | Contenu |
|---|---|
| `indexes[0]` | `page_id` (clé d'échantillonnage) |
| `blobs` | `event`, `workspace_id`, `target`, `channel`, `utm_source`, `utm_medium`, `utm_campaign`, `device`, `country` (`request.cf.country`), `referrer_host`, `visitor_hash` |
| `doubles` | `1` (compte), valeur éventuelle |

Filtres avant écriture : user-agents de robots connus, requêtes de préchargement
(`Sec-Purpose: prefetch`), aperçus de l'éditeur (`?preview=1`), un seul `page_view` par page
et par onglet (`sessionStorage`, comme Sociolink).

## 3. Taxonomie des événements

### Événements publics (visiteurs)

| Événement | Déclencheur | `target` / dimensions |
|---|---|---|
| `page_view` | Affichage de `/b/[slug]` | source (`qr`, `link`, `direct`, `referrer`), UTM |
| `action_click` | Clic sur un bouton d'action | `whatsapp`, `call`, `directions`, `website`, `email`, `cta1`, `cta2`, `review`, `social:{réseau}` |
| `link_click` | Passage par `/s/[code]` | `channel` (`qr` = scan), UTM |
| `vcard_download` | Téléchargement de la vCard | — |
| `gallery_open` | Ouverture d'une photo | position |
| `share` | Bouton partager (Web Share API) | — |

### Événements produit (serveur)

`user_signed_up`, `email_verified`, `workspace_created`, `page_created`, `page_published`,
`member_invited`, `member_joined`, `link_created`, `report_created`, `page_suspended`.
Écrits par les Server Actions, sans donnée personnelle (identifiants seulement).

## 4. KPIs du commerçant (tableau de bord d'espace et de page)

| KPI | Définition | Slot |
|---|---|---|
| **Vues** | Σ `page_view` | `@traffic` |
| **Visiteurs** | Σ visiteurs uniques par jour (approximation, indiquée comme telle) | `@traffic` |
| **Contacts générés** | Σ `action_click` sur `whatsapp`, `call`, `directions`, `email` | `@actions` |
| **Taux de contact** | Contacts générés ÷ Vues | `@actions` |
| **Scans QR** | Σ `link_click` où `channel = qr` | `@sources` |
| **Répartition des actions** | `action_click` par `target` | `@actions` |
| **Sources** | `page_view` par source et par campagne UTM | `@sources` |
| **Affluence** | `page_view` par jour de semaine × heure | `@traffic` |
| **Appareils, pays** | `page_view` par `device`, `country` | `@sources` |

Chaque KPI s'affiche sur 7, 30 ou 90 jours, avec la variation par rapport à la période
précédente. L'historique visible est borné par `plan.limits.analytics_days`.

## 5. KPIs de la plateforme (console opérateur)

| Famille | KPI | Définition |
|---|---|---|
| North Star | **Contacts générés par semaine** | Σ contacts générés, toutes pages |
| Acquisition | Inscriptions | `user_signed_up` par jour |
| Acquisition | Taux de vérification | `email_verified` ÷ `user_signed_up` |
| Activation | Activation à 7 jours | Espaces avec une page publiée dans les 7 jours suivant l'inscription |
| Engagement | Espaces actifs hebdo | Espaces avec une modification ou une consultation du tableau de bord sur 7 jours |
| Engagement | Pages vivantes | Pages publiées avec au moins une vue sur 7 jours |
| Rétention | Rétention S1, S4 | Cohortes d'inscription encore actives 1 et 4 semaines après |
| Confiance | Signalements ouverts, délai de traitement | `report` `open` ; médiane de `handled_at − created_at` |
| Technique | Taux d'erreur 5xx, p75 TTFB de `/b/*`, taux de hit du cache | Observabilité Workers (09) |
| Coût | Coût Cloudflare pour 10 000 vues | Facture ÷ vues |

Les KPIs SEO (impressions, positions, citations par les IA) sont définis dans 10 §8.

## 6. Rétention des données

| Donnée | Durée |
|---|---|
| Événements bruts (Analytics Engine) | 90 jours (limite du service) |
| `stat_daily` | 13 mois, purge par le cron quotidien |
| Sel du visiteur unique | 1 jour |
| Données d'une page supprimée | Purgées avec la page (30 jours) |
