# 04 — Visiteurs, utilisateurs, administrateurs

## 1. Acteurs

| Acteur | Identifié par | Accès |
|---|---|---|
| **Visiteur** | Rien (anonyme, aucun cookie) | Vitrine, pages publiées `/b/*`, liens courts `/s/*`, signalement |
| **Utilisateur** | Session (cookie `httpOnly`, session en base) | `/app/*`. Ses droits dépendent de son rôle **dans chaque espace**. |
| **Opérateur** | Session + `user.role` plateforme | `/admin/*`, selon son rôle plateforme |

Un même compte peut être utilisateur et opérateur. Les deux autorisations sont séparées :
être opérateur ne donne aucun rôle dans un espace, et inversement.

## 2. Rôles

### Dans un espace (`member.role`)

| Rôle | Résumé |
|---|---|
| `owner` | Propriétaire. Un seul par espace. Seul à transférer ou supprimer l'espace. |
| `admin` | Gère les membres (sauf l'owner), les pages et les paramètres |
| `editor` | Crée, modifie et publie les pages ; gère les médias et les liens courts |
| `viewer` | Lecture seule, y compris les statistiques |

### Sur la plateforme (`user.role`)

| Rôle | Résumé |
|---|---|
| `user` | Valeur par défaut, aucun accès à `/admin` |
| `support` | Lecture des comptes, espaces et pages ; renvoi d'emails de vérification |
| `moderator` | Support + traitement des signalements, suspension de pages |
| `superadmin` | Tout : suspension de comptes, feature flags, plans, quotas. Impersonation encadrée. |

## 3. Matrice des permissions dans un espace

`✔` autorisé, `—` refusé (403).

| Permission | owner | admin | editor | viewer |
|---|:-:|:-:|:-:|:-:|
| `page.read` (brouillons, aperçu) | ✔ | ✔ | ✔ | ✔ |
| `page.create` / `page.update` | ✔ | ✔ | ✔ | — |
| `page.publish` / `page.unpublish` | ✔ | ✔ | ✔ | — |
| `page.delete` | ✔ | ✔ | — | — |
| `media.upload` / `media.delete` | ✔ | ✔ | ✔ | — |
| `link.manage` (liens courts, QR, UTM) | ✔ | ✔ | ✔ | — |
| `analytics.read` | ✔ | ✔ | ✔ | ✔ |
| `member.invite` / `member.remove` / `member.role` | ✔ | ✔ (pas l'owner) | — | — |
| `workspace.settings` | ✔ | ✔ | — | — |
| `workspace.transfer` / `workspace.delete` | ✔ | — | — | — |
| `billing.manage` (plus tard) | ✔ | — | — | — |

Les permissions sont déclarées une fois, dans `src/lib/auth/permissions.ts`, avec le contrôle
d'accès du plugin `organization` de Better Auth. L'interface lit les mêmes permissions
(par le `WorkspaceProvider`) pour masquer les boutons. Masquer n'est jamais protéger.

## 4. Où le contrôle s'applique

Le playground montre qu'un layout ne se re-rend pas à la navigation. Un contrôle fait
seulement dans un layout ne protège donc ni les Server Actions ni les navigations client.
Le contrôle est en quatre couches, dont seule la dernière fait autorité.

```mermaid
flowchart LR
  R[Requête] --> P["proxy.ts<br/>cookie présent ?"]
  P -->|non| L["/connexion"]
  P -->|oui| Y["layout.tsx<br/>session + membre ?"]
  Y -->|non membre| N404["notFound()"]
  Y -->|membre| PG[page.tsx / action]
  PG --> D["DAL<br/>requireMember(ws, permission)"]
  D -->|refus| F403["forbidden()"]
  D -->|ok| DB[(D1)]
```

| Couche | Rôle | Fait autorité ? |
|---|---|---|
| `proxy.ts` | Redirige sans cookie, pour l'UX | Non |
| `layout.tsx` de zone | Affiche 404 ou la coquille correcte | Non |
| Page / Server Action | Appelle le DAL avec la permission voulue | Non |
| **DAL** (`src/lib/dal`) | Vérifie session, appartenance, permission ; **chaque requête SQL filtre par `organization_id`** | **Oui** |

Règles :

- **R-ACC-1** : aucune fonction du DAL n'accepte un identifiant de page sans l'identifiant
  de l'espace. Elle charge la page `WHERE id = ? AND organization_id = ?`.
- **R-ACC-2** : un espace dont on n'est pas membre renvoie **404**, pour ne pas révéler son
  existence. Un rôle insuffisant dans un espace dont on est membre renvoie **403**.
- **R-ACC-3** : chaque Server Action valide son entrée avec Zod **avant** l'autorisation,
  puis appelle le DAL. Aucune action n'écrit en base directement.
- **R-ACC-4** : toute action sensible (rôle, suppression, transfert, suspension,
  impersonation) écrit une ligne dans `audit_log`.

## 5. Sessions et comptes

| Sujet | Règle |
|---|---|
| Session | Ligne `session` en base, jeton aléatoire, cookie `httpOnly`, `Secure`, `SameSite=Lax`. Durée 30 jours, renouvelée à l'usage (Better Auth). |
| Révocation | La déconnexion supprime la ligne. La page Sécurité liste les sessions et permet de les révoquer. Suspendre un compte supprime toutes ses sessions. |
| Inscription | Email + mot de passe (12 caractères minimum), Turnstile, email vérifié avant de publier une page |
| Mot de passe oublié | Jeton unique, 30 minutes, 3 demandes par heure |
| Limites | `RL_AUTH` : 10 tentatives par minute par IP (`CF-Connecting-IP`) et 5 par minute par email |
| Opérateurs | Promus par un `superadmin` ou par script d'amorçage en CI. Aucune page publique ne crée d'opérateur (contrairement à `/admin/setup` de Sociolink). |
| MFA | TOTP obligatoire pour les opérateurs (plugin `twoFactor`), facultatif pour les utilisateurs |
| Impersonation | Désactivée par défaut. `superadmin` seulement, avec motif, durée d'une heure maximum, bannière visible et audit. |

## 6. Plans et quotas (décidé, Q7)

Les quotas sont appliqués dans le DAL, au moment de l'écriture, à partir de `plan.limits`.

| Limite | Gratuit |
|---|---|
| Espaces par compte (owner) | 1 |
| Pages par espace | 3 |
| Membres par espace | 1 |
| Images par page / taille par fichier / stockage total | 12 / 8 Mo / 250 Mo |
| Liens courts actifs | 5 par page, 25 par espace |
| Historique analytics visible | 90 jours |
| Badge « Créé avec tiekMoi » | Affiché |
