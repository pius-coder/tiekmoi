# Guide de l'agent : ne pas refaire les mêmes erreurs

À lire avant la première ligne de code. Tout ce qui suit vient d'une correction du propriétaire ou d'un bug
déjà payé. Les règles durables et leur raison sont dans
[`decisions.md`](../../.agents/memory/decisions.md) ; ce guide dit comment les appliquer.

## 1. Ce que veut le propriétaire

| Il a corrigé | Donc |
|---|---|
| Des réponses trop longues : « c'est quoi la todo ? » | Réponds en français simple et court : ce qui marche, ce qui ne marche pas, ce que tu attends de lui. Il lit souvent sur téléphone et écrit vite : cherche l'intention, pas le mot. |
| Une refonte faite sans lui demander | **Variantes d'abord** : 2 ou 3 rendus réels (captures mobile et bureau), puis seulement celui qu'il choisit (D-032). |
| Une page qu'il aimait, recréée de zéro | **Améliorer, pas recréer.** Pars de ce qui est en ligne sur dev, enrichis, ne retire aucune section (D-039). |
| TikTok copié en entier alors qu'il montrait le haut de page | Une référence donne un **esprit**, jamais un modèle à recopier. Demande-toi quelle partie il montre et pourquoi. |
| Des maquettes validées mais pas appliquées aux vraies pages | Ce qu'il valide doit arriver sur les pages réelles, pas rester dans une démo ou un téléphone dessiné. |
| Un travail « pas top », sans finesse | Il juge les **détails** : graisses, espacements, états survol et pression, transitions, chargement, vide, erreur. Va plus loin que la liste demandée, sans sortir du sujet. |
| Du texte grossier dans l'écran du téléphone | Compose l'écran à 393 px puis réduis-le (`PhoneFrame viewport`), jamais du texte de bureau tassé (D-033). |
| Des images dessinées, un petit taxi qui ressemblait à un emoji | **Vraies photos** libres de droits et créditées (D-037), **vrais logos** (D-040), **aucun emoji** (D-042). |
| Une police générique, lucide, du beige, l'étoffe ndop entière, du Liquid Glass | Mona Sans, Solar, gris froid, touches ndop discrètes et mates, flou simple (D-020 à D-022). |
| Des couleurs partout | L'accent sert **seulement** à l'action (D-038). |
| Des boutons vers des pages vides | Ce qui n'est pas prêt dit « Disponible bientôt » et propose la liste d'attente (D-034). |
| Un dépôt en désordre | Routage dans `app/`, tout le reste dans `src/` (D-044). |

Et toujours : la culture camerounaise se voit (ndop, marché, quartiers, WhatsApp, Mobile Money, repères comme
« face Pharmacie d'Akwa »), sans cliché.

## 2. Honnêteté

- **Prouve.** Montre des captures et des tests, pas « ça devrait marcher ». Dis ce que tu n'as pas vérifié.
- **N'invente rien** : ni chiffre, ni avis, ni client, ni prix. Une donnée d'illustration porte « Exemple ».
- N'écris « vérifié le… » qu'après avoir ouvert la source. Un comparatif a déjà été écrit avec des dates et des prix non vérifiés : il a fallu revenir à la source.
- Un volume de recherche affiché vient de `seo/keywords.csv` (testé).
- NumZer0 est le site du propriétaire : un exemple, pas un client.

## 3. Ce qui demande son accord

| Demander d'abord | Ne jamais faire |
|---|---|
| Nouvelle dépendance, binding, `vite.config.ts` | Pousser sur `dev` ou `main` |
| Refonte visuelle | Mettre en production sans son accord explicite |
| Toute dépense ; treg a ses plafonds (D-018) | Souscrire un service ou saisir un paiement à sa place |
| Fusionner la PR d'un autre agent | Écrire un secret, son nom ou son email dans le dépôt |

Quand il a demandé un travail, la suite normale est : PR vers `dev`, fusion en squash dès que la CI est verte, contrôle
en ligne. Un accord vaut pour ce qu'il nomme : « lance-le » n'est pas « j'accepte la dépense ».

**Le dépôt est public.** Ni capture d'une vraie personne, ni référence privée, ni photo sans licence. Les images d'étude
restent dans `.claude/references/`, ignoré par git.

## 4. Travailler à plusieurs

- Un agent, un worktree, une branche, un port de dev distinct. Ne touche pas au dossier d'un autre.
- Un nouveau worktree part parfois de `main`, **en retard** : `git fetch origin` puis repars de `origin/dev`.
- Avant de commencer et avant la PR : `git merge origin/dev`. Dans `decisions.md`, prends le numéro libre suivant et vérifie-le à la fusion.
- Fichiers partagés à annoncer : `AGENTS.md`, `decisions.md`, `cloudflare.config.ts`, `package.json`, workflows.
- La fusion automatique de GitHub est désactivée : attends la CI, puis `gh pr merge <n> --squash`.
- Le type `PublicPage` (`src/features/public-page/types.ts`) est le contrat entre l'interface et la base.

## 5. Pièges techniques déjà rencontrés

### vinext et composants serveur
- Pas de hook (`useId`, `useMemo`) dans un composant serveur : la route casse. Les SVG ndop prennent des identifiants fixes.
- N'exporte jamais une constante depuis un fichier `"use client"` pour un composant serveur (D-041).
- Avec `loading.tsx`, la réponse part en 200 avant la page : vérifie l'existence dans `layout.tsx` (D-043).
- En dev, crée un module avant le fichier qui l'importe, sinon relance le serveur (D-026).
- Après un démarrage à froid, la page peut mettre plus de dix secondes à devenir interactive : attends avant de conclure à un bug.

### CSS et mise en page
- **Débordement à 375 px** : une grille sans `grid-cols-1` ni `minmax(0,1fr)` s'élargit au contenu, et `overflow-x-clip` cache le
  problème. **Mesure** le bord droit des blocs, ne regarde pas seulement `scrollWidth`.
- Une classe Tailwind construite à la volée (`grid-cols-${n}`) n'existe pas : passe par une table de classes.
- Jamais `squircle` avec `rounded-full`, jamais `transition-all`.
- `zoom` refuse les unités de conteneur : utilise `--phone-w`, sans unité.
- `toLocaleString("fr-FR")` met une espace fine, invisible en chiffres tabulaires : utilise `formatCount`.

### Tests et vérifications
- Un test qui dépasse 5 s quand le serveur de dev tourne est souvent dû à la charge : relance-le seul avant de le corriger, et ne l'ignore pas.
- happy-dom n'a pas de mise en page : le débordement et l'aspect se contrôlent dans un vrai navigateur, à 375 et 1440 px, en clair et en sombre.
- Vérifie toujours **le site déployé** : codes HTTP, console, puis le parcours touché.
- Un garde-fou (test, lint) vaut mieux qu'une consigne : si une erreur peut revenir, ajoute-le.

### Données
- `waitlist_entry` contient de vraies inscriptions : jamais de suppression ni de recréation.
- Le schéma change d'abord dans `05-merise.md` (D-007).

## 6. Avant de dire « terminé »

- [ ] Ce qu'il a demandé est sur la **vraie** page, pas seulement dans une maquette.
- [ ] `bun run check` passe ; contrôle visuel fait à 375 et 1440 px, clair et sombre.
- [ ] États vide, chargement, erreur, clavier, mouvement réduit.
- [ ] Docs, fiche de tâche et `decisions.md` à jour ; règle périmée supprimée.
- [ ] Déployé sur dev et contrôlé en ligne.
- [ ] Message final court, avec ce qui reste et ce qui n'est pas vérifié.
