# 05 — Base de données (MERISE)

Démarche : règles de gestion → dictionnaire → **MCD** (conceptuel) → **MLD** (logique) →
**MPD** (physique, SQL D1/SQLite). Le MPD devient `src/lib/db/schema.ts` (Drizzle), puis
`migrations/`. Toute évolution du schéma met d'abord à jour ce document.

Conventions : MCD en français ; MLD et MPD en anglais `snake_case`, comme le code. La table
de correspondance est en section 4.

## 1. Règles de gestion

| # | Règle |
|---|---|
| RG-01 | Un utilisateur a un email unique (insensible à la casse) et peut appartenir à 0..n espaces. |
| RG-02 | Un espace a au moins un membre, et exactement un `owner`. Le dernier owner ne peut pas partir sans transférer. |
| RG-03 | Un membre a un seul rôle par espace : `owner`, `admin`, `editor` ou `viewer`. |
| RG-04 | Une invitation vise un email, un espace et un rôle ; elle expire après 7 jours et ne sert qu'une fois. |
| RG-05 | Un espace souscrit exactement un plan (par défaut `free`). Les quotas viennent du plan. |
| RG-06 | Une page appartient à exactement un espace. Son slug est unique sur toute la plateforme et n'est pas un mot réservé (03 §6). |
| RG-07 | Quand le slug d'une page change, l'ancien est conservé ; `/b/{ancien}` répond 301 vers le nouveau. Un ancien slug reste réservé 12 mois. |
| RG-08 | Une page a un statut : `draft`, `published`, `suspended` (par un modérateur) ; la suppression est logique (`deleted_at`) pendant 30 jours, puis la page est purgée. |
| RG-09 | Seule une page `published`, non supprimée, d'un espace non supprimé, est visible publiquement. Une page supprimée répond 410. |
| RG-10 | Une page a 0..7 jours d'horaires, chaque jour 0..2 plages (pause de midi). |
| RG-11 | Une page a au plus un lien par réseau social, parmi 6 réseaux. |
| RG-12 | Les URLs saisies n'acceptent que `https:` (et `http:` converti), `tel:` et `mailto:` pour les contacts, et une liste d'hôtes de carte connus pour l'intégration. |
| RG-13 | Un média appartient à un espace, compte dans son quota de stockage, et peut servir dans plusieurs pages du même espace (logo, bannière, galerie). SVG refusé. |
| RG-14 | La galerie d'une page contient au plus 12 médias, ordonnés, avec une légende facultative. |
| RG-15 | Un lien court a un code unique, pointe vers une page, porte un canal et des paramètres UTM, et peut être désactivé ou expirer. Un QR code encode toujours un lien court. |
| RG-16 | Les statistiques sont stockées par page, par jour, par métrique et par dimension, sans donnée personnelle. |
| RG-17 | Un signalement vise une page, peut venir d'un visiteur anonyme, et est traité par au plus un opérateur. |
| RG-18 | Le journal d'audit est append-only. Un acteur absent signifie une action du système. |
| RG-19 | Une page est indexable par les moteurs seulement si elle est publiée, que son propriétaire n'a pas demandé « ne pas référencer » (`seo_noindex`), et qu'elle atteint le seuil de qualité de 10 §5. |
| RG-20 | Une inscription à la liste d'attente porte un email unique (insensible à la casse), la date du consentement et la page d'origine ; l'activité et la ville sont facultatives. Aucune autre donnée personnelle. Elle est supprimée sur demande, ou 12 mois après l'ouverture. |
| RG-21 | Une page a un style d'affichage parmi `devanture`, `comptoir`, `quartier` (défaut `devanture`). Le style ne change ni les données, ni les liens, ni les règles d'indexation. Une rubrique sans contenu n'est pas affichée. |
| RG-22 | Une page a 0..30 articles ou prestations ordonnés, chacun avec un nom, un prix en FCFA, un détail, une durée et une photo de sa galerie facultatifs. Le visiteur compose une demande (0..20 de chaque) qui part sur WhatsApp ; rien n'est enregistré ni payé sur tiekMoi. |
| RG-23 | Une page a 0..3 repères (nom, type, position : en face, avant, après) et 0..5 indications de trajet. Le plan des repères est dessiné à partir de ces relations, sans carte tierce. |
| RG-24 | Une page a au plus une position (latitude, longitude). Elle sert au trajet Yango et aux données structurées. La position du visiteur n'est jamais demandée ni transmise. |
| RG-25 | Les moyens de paiement acceptés se choisissent parmi `momo`, `orange`, `especes`, `carte`. Ils informent ; tiekMoi n'encaisse rien. |

## 2. Dictionnaire des données (entités métier)

Les entités d'identité (utilisateur, session, identifiant, vérification, espace, membre,
invitation) suivent le schéma de Better Auth ; seuls leurs attributs propres à tiekMoi
sont listés.

| Entité | Attribut | Type | Contrainte |
|---|---|---|---|
| UTILISATEUR | role_plateforme | énum | `user`, `support`, `moderator`, `superadmin` |
| UTILISATEUR | banni, motif_ban, ban_expire_le | booléen, texte, date | Plugin admin |
| UTILISATEUR | deux_facteurs_actif | booléen | Plugin twoFactor, obligatoire pour les opérateurs (04 §5) |
| ESPACE | slug | texte 3–48 | Unique, réservé interdit |
| ESPACE | supprime_le | date | Suppression logique |
| PLAN | code | texte | `free`, puis plans payants |
| PLAN | limites | JSON | `{pages, members, storage_mb, links, analytics_days}` |
| PAGE | slug | texte 3–48 | `[a-z0-9-]`, unique global (RG-06) |
| PAGE | statut | énum | `draft`, `published`, `suspended` |
| PAGE | nom, accroche, categorie | texte 120 / 180 / 60 | Nom obligatoire |
| PAGE | description | texte 2000 | |
| PAGE | type_etablissement | texte | Type schema.org (`Bakery`, `Restaurant`…), défaut `LocalBusiness` (10 §5) |
| PAGE | ville, quartier | texte 60 | Affichés sous le nom, et dans le titre SEO |
| PAGE | couleur_accent | texte | `#rrggbb` en minuscules, défaut `#3047b8` (indigo Ndop) |
| PAGE | telephone, whatsapp | texte 20 | Format E.164 normalisé, `+237` par défaut (Q8) |
| PAGE | message_whatsapp | texte 300 | Message prérempli ; vide = « Bonjour {nom} » |
| PAGE | email, site, adresse, url_carte | texte | RG-12 |
| PAGE | bon_a_savoir | liste | 0..6 lignes courtes (« Livraison à Akwa ») |
| PAGE | cta1_libelle/url, cta2_libelle/url, url_avis | texte | RG-12 |
| PAGE | vcard_nom, vcard_fonction | texte 120 | |
| PAGE | fuseau | texte IANA | Par défaut `Africa/Douala` (marché Cameroun, Q8) |
| PAGE | seo_noindex | booléen | Défaut faux ; le propriétaire peut exclure sa page des moteurs (RG-19) |
| PAGE | layout_style | texte | `devanture`, `comptoir` ou `quartier`, défaut `devanture` (RG-21) |
| PAGE | rue, rue_croisee | texte 80 | Plan des repères (RG-23) |
| PAGE | latitude, longitude | réel | Ensemble ou absentes (RG-24) |
| PAGE | paiements | liste | Parmi `momo`, `orange`, `especes`, `carte` (RG-25) |
| ARTICLE | nom, detail | texte 80 / 120 | Nom obligatoire (RG-22) |
| ARTICLE | prix_fcfa, duree_min | entier | Prix ≥ 0 ; durée facultative |
| REPERE | nom, type, relation, dire | texte | RG-23 |
| LISTE_ATTENTE | email | texte | Unique, insensible à la casse (RG-20) |
| LISTE_ATTENTE | source · activite · ville | texte | Page d'origine obligatoire ; activité et ville facultatives |
| LISTE_ATTENTE | consentement_le · cree_le | date-heure | Obligatoires |
| PAGE | publiee_le, supprimee_le | date | |
| HORAIRE | jour | entier 1–7 | ISO, 1 = lundi |
| HORAIRE | rang | entier 0–1 | Plage du jour (RG-10) |
| HORAIRE | ouverture, fermeture | texte `HH:MM` | fermeture > ouverture |
| LIEN_SOCIAL | reseau | énum | `instagram`, `facebook`, `tiktok`, `linkedin`, `x`, `youtube` |
| MEDIA | cle_r2 | texte | `ws/{espace}/{id}.{ext}` |
| MEDIA | type_mime | énum | `image/jpeg`, `image/png`, `image/webp`, `image/avif` |
| MEDIA | octets, largeur, hauteur | entier | ≤ 8 Mo, ≤ 8000 px |
| MEDIA | sha256 | texte | Déduplication dans un espace |
| MEDIA | credit | texte 160 | Auteur et licence, affichés dans la visionneuse (D-037) ; vide pour les photos du commerçant |
| FIGURER | alternative | texte 200 | Texte alternatif de la photo dans cette page |
| LIEN_COURT | code | texte 6–12 | Unique, alphabet sans ambiguïté |
| LIEN_COURT | canal | énum | `qr`, `link`, `social`, `print`, `other` |
| LIEN_COURT | utm_source/medium/campaign/content | texte 100 | |
| LIEN_COURT | style_qr | JSON | Couleur, logo central, correction d'erreur |
| STAT_JOUR | metrique | énum | Voir 07 |
| STAT_JOUR | dimension | texte | `''` = total, sinon `source:qr`, `device:mobile`, `country:CM`… |
| SIGNALEMENT | motif | énum | `phishing`, `scam`, `illegal`, `impersonation`, `other` |
| SIGNALEMENT | statut | énum | `open`, `dismissed`, `actioned` |
| JOURNAL_AUDIT | action | texte | `page.suspend`, `member.role_change`… |

## 3. MCD

Entités en rectangle, associations en ovale, cardinalités MERISE `(min,max)` lues depuis
l'entité. Le MCD est découpé en trois vues.

### 3.1 Identité et espaces

```mermaid
flowchart LR
  U["UTILISATEUR<br/>id · nom · email<br/>email_verifie · role_plateforme<br/>banni · cree_le"]
  S["SESSION<br/>id · jeton · expire_le<br/>ip · agent"]
  I["IDENTIFIANT<br/>id · fournisseur<br/>mot_de_passe_hache"]
  E["ESPACE<br/>id · nom · slug<br/>logo · cree_le · supprime_le"]
  P["PLAN<br/>code · nom · limites"]
  INV["INVITATION<br/>id · email · role<br/>statut · expire_le"]

  OUV(["OUVRIR"])
  AUTH(["S'AUTHENTIFIER"])
  APP(["APPARTENIR<br/>role · rejoint_le"])
  SOU(["SOUSCRIRE<br/>depuis_le"])
  CON(["CONCERNER"])
  EMI(["ÉMETTRE"])

  U ---|"0,n"| OUV ---|"1,1"| S
  U ---|"1,n"| AUTH ---|"1,1"| I
  U ---|"0,n"| APP ---|"1,n"| E
  E ---|"1,1"| SOU ---|"0,n"| P
  E ---|"0,n"| CON ---|"1,1"| INV
  U ---|"0,n"| EMI ---|"1,1"| INV
```

### 3.2 Pages et contenu

```mermaid
flowchart LR
  E["ESPACE"]
  U["UTILISATEUR"]
  PG["PAGE<br/>id · slug · statut · nom<br/>accroche · categorie · description<br/>type_etablissement · ville · quartier<br/>couleur_accent · contacts · adresse<br/>cta · url_avis · vcard · fuseau<br/>style · seo_noindex · publiee_le · supprimee_le"]
  H["HORAIRE<br/>jour · rang<br/>ouverture · fermeture"]
  RS["LIEN_SOCIAL<br/>reseau · url"]
  SA["SLUG_ANCIEN<br/>slug · remplace_le"]
  M["MEDIA<br/>id · cle_r2 · type_mime<br/>octets · largeur · hauteur<br/>sha256 · credit · cree_le"]

  POS(["POSSÉDER"])
  HOR(["OUVRIR_LE"])
  RES(["ÊTRE_PRÉSENT_SUR"])
  POR(["AVOIR_PORTÉ"])
  STO(["STOCKER"])
  TEL(["TÉLÉVERSER"])
  GAL(["FIGURER<br/>ordre · legende · alternative"])
  LOG(["AVOIR_POUR_LOGO"])
  BAN(["AVOIR_POUR_BANNIÈRE"])

  E ---|"0,n"| POS ---|"1,1"| PG
  PG ---|"0,n"| HOR ---|"1,1"| H
  PG ---|"0,n"| RES ---|"1,1"| RS
  PG ---|"0,n"| POR ---|"1,1"| SA
  E ---|"0,n"| STO ---|"1,1"| M
  U ---|"0,n"| TEL ---|"0,1"| M
  PG ---|"0,n"| GAL ---|"0,n"| M
  PG ---|"0,1"| LOG ---|"0,n"| M
  PG ---|"0,1"| BAN ---|"0,n"| M
```

HORAIRE, LIEN_SOCIAL et SLUG_ANCIEN sont des entités faibles : identifiées relativement à
PAGE (identifiant relatif `(page, jour, rang)`, `(page, reseau)`, `slug`).

### 3.3 Partage, analytics, modération, plateforme

```mermaid
flowchart LR
  PG["PAGE"]
  U["UTILISATEUR"]
  E["ESPACE"]
  LC["LIEN_COURT<br/>code · canal · utm_*<br/>actif · expire_le · style_qr"]
  ST["STAT_JOUR<br/>jour · metrique<br/>dimension · valeur"]
  SG["SIGNALEMENT<br/>id · motif · detail<br/>email_contact · statut<br/>cree_le · traite_le · decision"]
  AU["JOURNAL_AUDIT<br/>id · action · cible_type<br/>cible_id · meta · ip · cree_le"]
  FL["FLAG<br/>cle · actif · regle"]

  PTR(["POINTER_VERS"])
  CRE(["CRÉER"])
  MES(["MESURER"])
  VIS(["VISER"])
  TRA(["TRAITER"])
  AGI(["AGIR"])
  POR(["PORTER_SUR"])

  PG ---|"0,n"| PTR ---|"1,1"| LC
  U ---|"0,n"| CRE ---|"0,1"| LC
  PG ---|"0,n"| MES ---|"1,1"| ST
  PG ---|"0,n"| VIS ---|"1,1"| SG
  U ---|"0,n"| TRA ---|"0,1"| SG
  U ---|"0,n"| AGI ---|"0,1"| AU
  E ---|"0,n"| POR ---|"0,1"| AU
```

FLAG est une entité isolée (configuration globale) ; son ciblage par espace est stocké dans
`regle` (JSON) au lancement.

## 4. MLD

Notation : `TABLE(clé primaire, attribut, #clé_étrangère)`. Règles de passage appliquées :
une association `(x,1)–(x,n)` devient une clé étrangère côté `(x,1)` ; une association
`(x,n)–(x,n)` ou porteuse de données devient une table.

| Entité / association MCD | Table |
|---|---|
| UTILISATEUR | `user` |
| SESSION | `session` |
| IDENTIFIANT | `account` |
| (jetons email) | `verification` |
| (code TOTP) | `two_factor` |
| ESPACE | `organization` |
| APPARTENIR | `member` |
| INVITATION | `invitation` |
| PLAN | `plan` |
| PAGE | `page` |
| HORAIRE | `page_hours` |
| LIEN_SOCIAL | `page_social` |
| SLUG_ANCIEN | `page_slug_history` |
| ARTICLE | `page_service` |
| REPERE | `page_landmark` |
| MEDIA | `media` |
| FIGURER | `page_gallery` |
| LIEN_COURT | `short_link` |
| STAT_JOUR | `stat_daily` |
| SIGNALEMENT | `report` |
| JOURNAL_AUDIT | `audit_log` |
| FLAG | `feature_flag` |
| LISTE_ATTENTE | `waitlist_entry` |

```text
user(id, name, email, email_verified, image, role, banned, ban_reason, ban_expires, two_factor_enabled,
     created_at, updated_at)
session(id, token, expires_at, ip_address, user_agent, impersonated_by, active_organization_id,
        created_at, updated_at, #user_id)
account(id, account_id, provider_id, access_token, refresh_token, id_token, access_token_expires_at,
        refresh_token_expires_at, scope, password, created_at, updated_at, #user_id)
verification(id, identifier, value, expires_at, created_at, updated_at)
two_factor(id, secret, backup_codes, verified, failed_verification_count, locked_until, #user_id)
plan(code, name, limits)
organization(id, name, slug, logo, metadata, created_at, deleted_at, #plan_code)
member(id, role, created_at, #organization_id, #user_id)                 -- unique(organization_id, user_id)
invitation(id, email, role, status, expires_at, created_at, #organization_id, #inviter_id)
media(id, r2_key, mime, bytes, width, height, sha256, credit, created_at, #organization_id, #uploaded_by)
page(id, slug, status, name, tagline, category, schema_type, description, city, neighborhood, accent,
     phone, whatsapp, whatsapp_message, email, website, address, map_url, hours_note, good_to_know,
     cta1_label, cta1_url, cta2_label, cta2_url, review_url, vcard_name, vcard_title, timezone,
     layout_style, services_title, order_verb, street, cross_street, directions, payments,
     latitude, longitude, seo_noindex, published_at, created_at, updated_at, deleted_at,
     #organization_id, #logo_media_id, #cover_media_id)
page_service(id, position, name, detail, price, minutes, #page_id, #media_id)  -- unique(page_id, position)
page_landmark(#page_id, relation, kind, name, say)                       -- pk(page_id, relation)
page_hours(#page_id, day, slot, opens, closes)                           -- pk(page_id, day, slot)
page_social(#page_id, network, url)                                      -- pk(page_id, network)
page_slug_history(slug, replaced_at, #page_id)
page_gallery(#page_id, #media_id, position, caption, alt)                -- pk(page_id, media_id)
short_link(code, channel, utm_source, utm_medium, utm_campaign, utm_content, active,
           expires_at, qr_style, created_at, #page_id, #created_by)
stat_daily(#page_id, day, metric, dimension, value)                      -- pk(page_id, day, metric, dimension)
report(id, reason, detail, contact_email, status, decision, created_at, handled_at, #page_id, #handled_by)
audit_log(id, action, target_type, target_id, meta, ip, created_at, #actor_id, #organization_id)
feature_flag(key, enabled, rule, updated_at)
waitlist_entry(id, email, source, sector, city, consent_at, created_at)  -- hors espace (RG-20)
```

`organization_id` est dénormalisé sur `media` et présent sur `page`, ce qui permet au DAL de
filtrer chaque requête par espace (R-ACC-1) sans jointure.

## 5. MPD (D1 / SQLite)

D1 applique les clés étrangères par défaut. Identifiants : texte aléatoire (UUID v7 ou
équivalent, généré par l'application). Dates : entier, millisecondes Unix. Énumérations :
`CHECK`. Les tables de Better Auth sont générées par son CLI ; elles figurent ici en version
abrégée pour montrer les contraintes ajoutées par tiekMoi.

`src/lib/db/schema.ts` est la version exécutable de cette section : mêmes tables, mêmes contraintes,
nommées `<table>_<colonne>_ck` pour que chaque refus soit identifiable. `src/lib/db/schema.d1.test.ts`
applique les migrations sur une vraie D1 locale et vérifie chaque contrainte. Deux écarts de
syntaxe seulement : un `UNIQUE` de colonne devient un index unique, et `WITHOUT ROWID`
(`stat_daily`) est ajouté à la main dans la migration, car Drizzle ne sait pas l'écrire.

```sql
-- Identité (Better Auth, abrégé) ------------------------------------------
CREATE TABLE user (
  id             TEXT PRIMARY KEY,
  name           TEXT NOT NULL,
  email          TEXT NOT NULL,
  email_verified INTEGER NOT NULL DEFAULT 0,
  image          TEXT,
  role           TEXT NOT NULL DEFAULT 'user'
                 CHECK (role IN ('user','support','moderator','superadmin')),
  banned         INTEGER NOT NULL DEFAULT 0,
  ban_reason     TEXT,
  ban_expires    INTEGER,
  two_factor_enabled INTEGER NOT NULL DEFAULT 0,
  created_at     INTEGER NOT NULL,
  updated_at     INTEGER NOT NULL
);
CREATE UNIQUE INDEX user_email_uq ON user (lower(email));

CREATE TABLE session (
  id                     TEXT PRIMARY KEY,
  user_id                TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  token                  TEXT NOT NULL UNIQUE,
  expires_at             INTEGER NOT NULL,
  ip_address             TEXT,
  user_agent             TEXT,
  impersonated_by        TEXT REFERENCES user(id) ON DELETE SET NULL,
  active_organization_id TEXT,
  created_at             INTEGER NOT NULL,
  updated_at             INTEGER NOT NULL
);
CREATE INDEX session_user_idx ON session (user_id);
-- account, verification, two_factor : colonnes de Better Auth 1.7 (section 4), sans contrainte ajoutée.

-- Espaces -----------------------------------------------------------------
CREATE TABLE plan (
  code   TEXT PRIMARY KEY,
  name   TEXT NOT NULL,
  limits TEXT NOT NULL CHECK (json_valid(limits))
);
INSERT INTO plan VALUES ('free', 'Gratuit',
  '{"pages":3,"members":1,"storage_mb":250,"links":25,"links_per_page":5,"analytics_days":90}');

CREATE TABLE organization (
  id         TEXT PRIMARY KEY,
  name       TEXT NOT NULL,
  slug       TEXT NOT NULL UNIQUE CHECK (slug NOT GLOB '*[^a-z0-9-]*' AND length(slug) BETWEEN 3 AND 48),
  logo       TEXT,
  metadata   TEXT,                               -- réservé à Better Auth
  plan_code  TEXT NOT NULL DEFAULT 'free' REFERENCES plan(code),
  created_at INTEGER NOT NULL,
  deleted_at INTEGER
);

CREATE TABLE member (
  id              TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL REFERENCES organization(id) ON DELETE CASCADE,
  user_id         TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  role            TEXT NOT NULL CHECK (role IN ('owner','admin','editor','viewer')),
  created_at      INTEGER NOT NULL,
  UNIQUE (organization_id, user_id)
);
CREATE UNIQUE INDEX member_one_owner_uq ON member (organization_id) WHERE role = 'owner';  -- RG-02
CREATE INDEX member_user_idx ON member (user_id);

CREATE TABLE invitation (
  id              TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL REFERENCES organization(id) ON DELETE CASCADE,
  inviter_id      TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  email           TEXT NOT NULL,
  role            TEXT NOT NULL CHECK (role IN ('admin','editor','viewer')),
  status          TEXT NOT NULL DEFAULT 'pending'
                  CHECK (status IN ('pending','accepted','rejected','canceled')),
  expires_at      INTEGER NOT NULL,
  created_at      INTEGER NOT NULL
);
CREATE INDEX invitation_org_idx ON invitation (organization_id);
CREATE INDEX invitation_email_idx ON invitation (email);

-- Médias ------------------------------------------------------------------
CREATE TABLE media (
  id              TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL REFERENCES organization(id) ON DELETE CASCADE,
  uploaded_by     TEXT REFERENCES user(id) ON DELETE SET NULL,
  r2_key          TEXT NOT NULL UNIQUE,
  mime            TEXT NOT NULL CHECK (mime IN ('image/jpeg','image/png','image/webp','image/avif')),
  bytes           INTEGER NOT NULL CHECK (bytes BETWEEN 1 AND 8388608),
  width           INTEGER NOT NULL CHECK (width BETWEEN 1 AND 8000),
  height          INTEGER NOT NULL CHECK (height BETWEEN 1 AND 8000),
  sha256          TEXT NOT NULL,
  credit          TEXT NOT NULL DEFAULT '',
  created_at      INTEGER NOT NULL,
  UNIQUE (organization_id, sha256)
);

-- Pages -------------------------------------------------------------------
CREATE TABLE page (
  id              TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL REFERENCES organization(id) ON DELETE CASCADE,
  slug            TEXT NOT NULL UNIQUE CHECK (slug NOT GLOB '*[^a-z0-9-]*' AND length(slug) BETWEEN 3 AND 48),
  status          TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','suspended')),
  name            TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 120),
  tagline         TEXT NOT NULL DEFAULT '',
  category        TEXT NOT NULL DEFAULT '',
  schema_type     TEXT NOT NULL DEFAULT 'LocalBusiness',
  description     TEXT NOT NULL DEFAULT '' CHECK (length(description) <= 2000),
  city            TEXT NOT NULL DEFAULT '',
  neighborhood    TEXT NOT NULL DEFAULT '',
  accent          TEXT NOT NULL DEFAULT '#3047b8' CHECK (accent GLOB '#[0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f]'),
  logo_media_id   TEXT REFERENCES media(id) ON DELETE SET NULL,
  cover_media_id  TEXT REFERENCES media(id) ON DELETE SET NULL,
  phone           TEXT NOT NULL DEFAULT '',
  whatsapp        TEXT NOT NULL DEFAULT '',
  whatsapp_message TEXT NOT NULL DEFAULT '',
  email           TEXT NOT NULL DEFAULT '',
  website         TEXT NOT NULL DEFAULT '',
  address         TEXT NOT NULL DEFAULT '',
  map_url         TEXT NOT NULL DEFAULT '',
  hours_note      TEXT NOT NULL DEFAULT '',
  good_to_know    TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(good_to_know)),
  cta1_label      TEXT NOT NULL DEFAULT '', cta1_url TEXT NOT NULL DEFAULT '',
  cta2_label      TEXT NOT NULL DEFAULT '', cta2_url TEXT NOT NULL DEFAULT '',
  review_url      TEXT NOT NULL DEFAULT '',
  vcard_name      TEXT NOT NULL DEFAULT '',
  vcard_title     TEXT NOT NULL DEFAULT '',
  timezone        TEXT NOT NULL DEFAULT 'Africa/Douala',
  layout_style    TEXT NOT NULL DEFAULT 'devanture' CHECK (layout_style IN ('devanture','comptoir','quartier')),
  services_title  TEXT NOT NULL DEFAULT '',
  order_verb      TEXT NOT NULL DEFAULT 'commander' CHECK (order_verb IN ('commander','reserver')),
  street          TEXT NOT NULL DEFAULT '',
  cross_street    TEXT NOT NULL DEFAULT '',
  directions      TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(directions)),  -- 0..5 lignes (RG-23)
  payments        TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(payments)),    -- RG-25
  latitude        REAL CHECK (latitude BETWEEN -90 AND 90),
  longitude       REAL CHECK (longitude BETWEEN -180 AND 180),
  seo_noindex     INTEGER NOT NULL DEFAULT 0 CHECK (seo_noindex IN (0,1)),
  published_at    INTEGER,
  created_at      INTEGER NOT NULL,
  updated_at      INTEGER NOT NULL,
  deleted_at      INTEGER,
  CHECK ((latitude IS NULL) = (longitude IS NULL))
);

-- Articles et prestations de la commande composée (RG-22).
CREATE TABLE page_service (
  id        TEXT PRIMARY KEY,
  page_id   TEXT NOT NULL REFERENCES page(id) ON DELETE CASCADE,
  position  INTEGER NOT NULL CHECK (position BETWEEN 0 AND 29),
  name      TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  detail    TEXT NOT NULL DEFAULT '',
  price     INTEGER NOT NULL CHECK (price >= 0),
  minutes   INTEGER CHECK (minutes > 0),
  media_id  TEXT REFERENCES media(id) ON DELETE SET NULL,
  UNIQUE (page_id, position)
);

-- Repères du quartier (RG-23) : un par position autour de la porte.
CREATE TABLE page_landmark (
  page_id   TEXT NOT NULL REFERENCES page(id) ON DELETE CASCADE,
  relation  TEXT NOT NULL CHECK (relation IN ('face','gauche','droite')),
  kind      TEXT NOT NULL,
  name      TEXT NOT NULL,
  say       TEXT NOT NULL,
  PRIMARY KEY (page_id, relation)
);

-- Liste d'attente du lancement (RG-20) : migrations/0001_waitlist_entry.sql.
-- Hors des espaces : elle précède les comptes, et ne se lie à aucun utilisateur.
CREATE TABLE waitlist_entry (
  id          TEXT PRIMARY KEY,
  email       TEXT NOT NULL UNIQUE COLLATE NOCASE,
  source      TEXT NOT NULL,
  sector      TEXT,
  city        TEXT,
  consent_at  TEXT NOT NULL,
  created_at  TEXT NOT NULL
);
CREATE INDEX page_org_idx ON page (organization_id) WHERE deleted_at IS NULL;

CREATE TABLE page_hours (
  page_id TEXT NOT NULL REFERENCES page(id) ON DELETE CASCADE,
  day     INTEGER NOT NULL CHECK (day BETWEEN 1 AND 7),
  slot    INTEGER NOT NULL DEFAULT 0 CHECK (slot IN (0,1)),
  opens   TEXT NOT NULL CHECK (opens GLOB '[0-2][0-9]:[0-5][0-9]'),
  closes  TEXT NOT NULL CHECK (closes GLOB '[0-2][0-9]:[0-5][0-9]'),
  PRIMARY KEY (page_id, day, slot),
  CHECK (closes > opens)
);  -- un jour absent = fermé

CREATE TABLE page_social (
  page_id TEXT NOT NULL REFERENCES page(id) ON DELETE CASCADE,
  network TEXT NOT NULL CHECK (network IN ('instagram','facebook','tiktok','linkedin','x','youtube')),
  url     TEXT NOT NULL CHECK (url LIKE 'https://%'),
  PRIMARY KEY (page_id, network)
);

CREATE TABLE page_slug_history (
  slug        TEXT PRIMARY KEY,
  page_id     TEXT NOT NULL REFERENCES page(id) ON DELETE CASCADE,
  replaced_at INTEGER NOT NULL
);
CREATE INDEX page_slug_history_page_idx ON page_slug_history (page_id);

CREATE TABLE page_gallery (
  page_id  TEXT NOT NULL REFERENCES page(id) ON DELETE CASCADE,
  media_id TEXT NOT NULL REFERENCES media(id) ON DELETE CASCADE,
  position INTEGER NOT NULL CHECK (position BETWEEN 0 AND 11),
  caption  TEXT NOT NULL DEFAULT '' CHECK (length(caption) <= 140),
  alt      TEXT NOT NULL DEFAULT '' CHECK (length(alt) <= 200),
  PRIMARY KEY (page_id, media_id),
  UNIQUE (page_id, position)
);

-- Partage -----------------------------------------------------------------
CREATE TABLE short_link (
  code         TEXT PRIMARY KEY CHECK (length(code) BETWEEN 6 AND 12),
  page_id      TEXT NOT NULL REFERENCES page(id) ON DELETE CASCADE,
  created_by   TEXT REFERENCES user(id) ON DELETE SET NULL,
  channel      TEXT NOT NULL DEFAULT 'link' CHECK (channel IN ('qr','link','social','print','other')),
  utm_source   TEXT, utm_medium TEXT, utm_campaign TEXT, utm_content TEXT,
  active       INTEGER NOT NULL DEFAULT 1,
  expires_at   INTEGER,
  qr_style     TEXT CHECK (qr_style IS NULL OR json_valid(qr_style)),
  created_at   INTEGER NOT NULL
);
CREATE INDEX short_link_page_idx ON short_link (page_id);

-- Analytics (agrégats ; les événements bruts sont dans Analytics Engine) ----
CREATE TABLE stat_daily (
  page_id   TEXT NOT NULL REFERENCES page(id) ON DELETE CASCADE,
  day       TEXT NOT NULL CHECK (day GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
  metric    TEXT NOT NULL,
  dimension TEXT NOT NULL DEFAULT '',
  value     INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (page_id, day, metric, dimension)
) WITHOUT ROWID;

-- Modération et plateforme ------------------------------------------------
CREATE TABLE report (
  id            TEXT PRIMARY KEY,
  page_id       TEXT NOT NULL REFERENCES page(id) ON DELETE CASCADE,
  reason        TEXT NOT NULL CHECK (reason IN ('phishing','scam','illegal','impersonation','other')),
  detail        TEXT NOT NULL DEFAULT '' CHECK (length(detail) <= 2000),
  contact_email TEXT,
  status        TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','dismissed','actioned')),
  decision      TEXT,
  handled_by    TEXT REFERENCES user(id) ON DELETE SET NULL,
  created_at    INTEGER NOT NULL,
  handled_at    INTEGER
);
CREATE INDEX report_open_idx ON report (created_at) WHERE status = 'open';
CREATE INDEX report_page_idx ON report (page_id);

CREATE TABLE audit_log (
  id              TEXT PRIMARY KEY,
  actor_id        TEXT REFERENCES user(id) ON DELETE SET NULL,
  organization_id TEXT REFERENCES organization(id) ON DELETE SET NULL,
  action          TEXT NOT NULL,
  target_type     TEXT NOT NULL,
  target_id       TEXT NOT NULL,
  meta            TEXT CHECK (meta IS NULL OR json_valid(meta)),
  ip              TEXT,
  created_at      INTEGER NOT NULL
);
CREATE INDEX audit_org_idx ON audit_log (organization_id, created_at);

CREATE TABLE feature_flag (
  key        TEXT PRIMARY KEY,
  enabled    INTEGER NOT NULL DEFAULT 0,
  rule       TEXT CHECK (rule IS NULL OR json_valid(rule)),
  updated_at INTEGER NOT NULL
);
```

## 6. Règles non exprimables en SQL (appliquées par le DAL)

| Règle | Où |
|---|---|
| RG-02 dernier owner | `dal/members.ts` : refus de retirer ou rétrograder l'owner sans transfert |
| RG-05 quotas | `dal/quotas.ts`, dans la même transaction que l'insertion (`db.batch`) |
| RG-06 / RG-07 slug réservé, ancien slug réservé 12 mois | `dal/pages.ts` + `src/lib/security/reserved.ts` |
| RG-09 visibilité publique | Une seule requête, `queries.getPublishedPage()` |
| RG-12 URLs sûres | `src/lib/security/url.ts`, appelé par les schémas Zod |
| RG-14 12 images | Contrainte `position BETWEEN 0 AND 11` + contrôle applicatif |
| RG-19 seuil de qualité SEO | `src/lib/seo/quality.ts`, lu par `generateMetadata` et par `sitemap.ts` |
| RG-13 clé d'un média | `ws/{espace}/{id}.{ext}` dans R2. Exception : une clé `demo/…` désigne un fichier de `public/`, pour les seuls commerces de démonstration du jeu local |
| RG-18 audit append-only | Aucune fonction `update`/`delete` exposée sur `audit_log` |

## 7. Points à valider

- `stat_daily` garde 13 mois ; la purge est faite par le cron quotidien.
- Q1 est tranché pour D1 : le MPD ci-dessus est la cible.
