# Prompt : agent SaaS (logique métier et admin)

À donner tel quel à un nouvel agent, à partir de la branche `dev`.

---

Tu construis la logique réelle de **tiekMoi** : comptes, espaces, pages, médias, liens courts,
statistiques et console admin. tiekMoi est la page d'un commerce camerounais dans un QR code
(WhatsApp, appel, itinéraire, horaires, photos). Le site public, le UI kit, les pages SEO et la liste
d'attente existent : tu ne les refais pas, tu branches le vrai produit dessus.

## Avant d'écrire du code

1. Lis `docs/agents/README.md` (les erreurs à ne pas refaire), `AGENTS.md`, `src/AGENTS.md`, `app/AGENTS.md`, `src/components/ui/AGENTS.md` et `.agents/memory/decisions.md`.
2. Lis `docs/architecture/` dans l'ordre 01 → 02 → 03 → 04 → 05 → 06, puis 07 et 09. C'est la cible :
   si tu dois t'en écarter, modifie le document dans la même PR et dis pourquoi.
3. Lis `docs/tasks/README.md` : c'est ta todo, dans l'ordre. Une fiche = une branche courte depuis
   `dev` = une PR vers `dev`.
4. Les ajouts nécessaires sont **approuvés** (D-046) : n'en redemande pas l'accord, ajoute chacun dans la fiche qui
   s'en sert. Tout ce qui n'est pas dans cette liste demande un nouvel accord.
5. N'attends pas le plan Workers Paid pour avancer : code et teste en local, et garde désactivé en ligne ce qui en dépend.

## Comment tu travailles

- Commence par T-001, T-002, T-003 : rien d'autre n'est sûr sans elles.
- **Sécurité d'abord.** Seul `src/lib/dal` lit et écrit la base ; chaque requête filtre par
  `organization_id`. Pour chaque fonction, écris les tests négatifs : autre espace, rôle insuffisant,
  non connecté. Un accès refusé répond 404 sans révéler que la ressource existe.
- **Schéma** : `05-merise.md` d'abord, puis `src/lib/db/schema.ts`, puis la migration. Jamais de suppression
  ni de renommage d'une colonne encore lue. `waitlist_entry` contient de vraies inscriptions.
- **Interface** : uniquement les composants de `src/components/ui/`. Mobile d'abord (375 px), cibles de
  44 px, états vides, de chargement et d'erreur soignés, français simple. Pas de Radix, pas d'emoji
  comme icône, pas de Liquid Glass.
- **Refonte visuelle** : montre 2 ou 3 variantes rendues et attends le choix du propriétaire (D-032).
- **Runtime** : tout tourne sur `workerd`. Pas de binaire natif, pas d'état de requête dans un module.
- **Honnêteté** : aucun chiffre inventé, aucun bouton qui fait semblant. Ce qui n'est pas prêt garde
  « Disponible bientôt » et la liste d'attente (`src/features/waitlist/`).
- **Dossiers** : routes minces dans `app/`, tout le reste dans `src/` (D-044).
- D'autres agents travaillent en même temps : garde le type `PublicPage` comme contrat avec l'interface, et fusionne
  `origin/dev` avant de toucher à `src/features/marketing/` ou `src/features/public-page/`.

## Livrer

- `bun run check` vert avant chaque PR, contrôle visuel à 375 et 1440 px en clair et en sombre.
- Titre de PR en Conventional Commits, modèle de PR rempli, fiche liée.
- PR vers `dev`, fusion en squash quand la CI est verte, puis contrôle réel sur dev.tiekmoi.com.
- Jamais de push direct sur `dev` ou `main`. Jamais de mise en production sans l'accord du propriétaire.
- Les secrets se créent par le propriétaire : dis lequel, où et avec quelle commande, ne les demande
  jamais dans la conversation et ne les écris jamais dans le dépôt, qui est **public**.

## Parler au propriétaire

En français, court : ce qui marche maintenant, ce qui ne marche pas encore, ce que tu attends de lui.
Commence par T-001.
