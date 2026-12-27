# 01 — Vision et périmètre

## Le produit

tiekMoi est la page entreprise qui tient dans un QR code, en SaaS. Un commerçant crée un
compte, décrit son établissement (logo, bannière, contacts, horaires, galerie, réseaux),
publie la page et la partage par lien, QR code ou lien court. Il suit ensuite combien de
personnes l'ont vue et contacté.

## Marché (décidé, Q8)

- **Cameroun**, tous secteurs d'activité (commerce, restauration, beauté, services, artisanat…).
- Français au lancement ; anglais ensuite (le pays est bilingue), clés de traduction prêtes.
- Conséquences : fuseau `Africa/Douala`, numéros normalisés en E.164 avec `+237` par défaut,
  WhatsApp comme action principale, usage mobile sur réseau lent (budget JS strict, images
  légères), paiement futur en XAF par mobile money (Orange Money, MTN MoMo).

## Ce que tiekMoi reprend de Sociolink

| Fonction Sociolink | Dans tiekMoi |
|---|---|
| Fiche entreprise (nom, accroche, catégorie, description, logo, bannière, couleur) | Identique, modèle normalisé en base (05) |
| Contacts : téléphone, WhatsApp, email, site, adresse, carte | Identique |
| Horaires par jour, statut « ouvert maintenant » dans le fuseau du visiteur | Identique, calcul côté client (03) |
| Galerie (12 images max), réseaux sociaux (6), 2 boutons d'action, lien d'avis | Identique |
| QR code PNG/SVG | Le QR encode un lien court mesuré (07) |
| Compteur de vues | Remplacé par des événements analytics (07) |
| Design iOS/HIG, dock mobile, mode sombre | Conservé comme base du UI Kit (08) |

## Ce que tiekMoi corrige (issu de l'audit Sociolink)

| Défaut Sociolink | Exigence tiekMoi |
|---|---|
| Un seul admin, toutes les fiches visibles par tout compte connecté | Multi-tenant : espaces, membres, rôles. Toute requête est filtrée par espace (04). |
| Session HMAC de 30 jours, non révocable | Sessions en base, révocables, rotatives (04) |
| `/admin/setup` ouvert tant qu'aucun compte n'existe | Inscription publique protégée par Turnstile ; opérateurs créés hors de l'interface publique (04) |
| Upload SVG servi publiquement (XSS stocké) | SVG refusé, octets magiques vérifiés, stockage R2 privé (02) |
| URLs utilisateur non filtrées (`javascript:`, iframe libre) | Seuls `https:`, `tel:`, `mailto:` et les URLs de carte connues sont acceptés (05, RG-12) |
| Limiteur de connexion en mémoire, basé sur `x-forwarded-for` | Binding Rate Limiting de Cloudflare, clé sur `CF-Connecting-IP` et sur le compte (04) |
| Pages publiques rendues à chaque requête | Pages publiques en cache, invalidées par tag à la publication (03) |
| Slugs réservés incomplets (`media` manquant) | Liste réservée dérivée des segments de premier niveau (03) |
| Aucun test, aucune CI | Pipeline qualité bloquant (09) |

## Modules (contextes métier)

| Module | Responsabilité |
|---|---|
| Identité | Comptes, sessions, vérification d'email, mot de passe oublié |
| Espaces | Espaces, membres, invitations, rôles, transfert de propriété |
| Pages | Contenu, horaires, galerie, publication, historique des slugs |
| Médias | Upload, contrôle, stockage R2, quotas, purge |
| Partage | Liens courts, QR codes, UTM |
| Analytics | Collecte d'événements, agrégation, tableaux de bord |
| Modération | Signalements, suspension, journal d'audit |
| Plateforme | Console opérateur, feature flags, plans et quotas |
| Facturation | Hors lancement. Le modèle prévoit `plan` et `subscription` pour l'ajouter sans refonte. |

## Domaines et URLs

| URL | Usage | Statut |
|---|---|---|
| `tiekmoi.com` | Site vitrine, application, console opérateur (un seul Worker) | **Décidé** (domaine) / **Proposé** (un seul Worker) |
| `www.tiekmoi.com` | Redirection 301 vers l'apex | Proposé |
| `tiekmoi.com/b/{slug}` | Page publique d'un établissement | **Décidé** (Q4) |
| `tiekmoi.com/s/{code}` | Lien court, 302, mesuré | Proposé |
| `tiekmoi.com/app` | Espace client | Proposé |
| `tiekmoi.com/admin` | Console opérateur | Proposé |
| `dev.tiekmoi.com` | Préproduction / intégration (`dev`) | **Décidé** (D-019) |

Un seul domaine garde les cookies de session simples (un seul hôte, `SameSite=Lax`). Les
domaines personnalisés des clients sont hors lancement.

## Hors périmètre du lancement

Paiement, domaines personnalisés, API publique, version anglaise (clés de traduction prêtes),
connexion OAuth, application mobile.
