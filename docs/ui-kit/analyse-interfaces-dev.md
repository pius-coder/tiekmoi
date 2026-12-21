# Analyse : ce que Jakub Krehel écrit et ce qu'il applique

Relevé du 2026-12-21 sur <https://interfaces.dev> et <https://jakub.kr>.

Méthode :

- **REA (`capture_browser_scenario`)** : capture de la structure de jakub.kr (DOM et arbre d'accessibilité), preuve `ev_7e8fd875c30df8ff265d6da9b626ba89f237b3554e0118f99daff1f5717b7c58`.
- **Mesure dans le navigateur** : `getComputedStyle` et les règles CSS chargées, sur interfaces.dev et jakub.kr.
- **Captures** : `captures/` (bureau et mobile).

Le site est publié en thème sombre ; les valeurs ci-dessous sont celles de ce thème.

## 1. Correspondance règle → application → tiekMoi

| Règle du skill | Ce que son site fait vraiment (mesuré) | Décision tiekMoi |
|---|---|---|
| Rayon extérieur = intérieur + marge (better-ui) | Carte de skill : rayon 18 px, marge 4 px ; tuile intérieure 14 px (18 = 14 + 4). Puce « by Jakub » : capsule de 42 px avec 4 px de marge autour d'une capsule de 34 px. | Nouveau composant `Shell` : coque à 4 px de marge, enfants au rayon − 4. Puces à double anneau (`Chip`). |
| Ombres pour l'élévation, anneau en sombre (better-ui) | Toutes les surfaces : `0 0 0 1px #ffffff14` (8 %) ; survol `#ffffff21` (13 %). Aucune ombre portée en sombre. | Déjà appliqué (`--shadow-border`). Ajout d'un état survol et d'un état pressé de l'anneau. |
| Une seule action pleine par vue (better-colors) | Un seul bouton bleu par écran (« Subscribe »). Les autres boutons sont des **surfaces** (fond de carte + anneau), pas des aplats gris. | Variante `gray` remplacée par `surface` (fond surface + anneau). L'aplat gris reste pour les contrôles (segmenté). |
| Bouton principal | Dégradé vertical léger (sky-400 → sky-500), reflet intérieur `inset 0 0 1px 1px #ffffff0f`, ombre `0 1.5px 2px #0000001a`, anneau `0 0 0 1px` de la teinte foncée. | Même construction sur l'indigo Ndop, le vert WhatsApp et le rouge danger. |
| Pression 0,96, jamais désactivé (better-motion) | `.btn-tap:active:not(:disabled) { scale: .97 }` ; transitions `scale, color, background-color, box-shadow` en **200 ms ease-out**. | 0,97 sur les boutons (comme son site), 200 ms, propriétés nommées. |
| Centrage optique : 2 px de moins côté icône (better-ui) | Systématisé : `.btn:has(> svg:first-child)` retire `--btn-icon-offset` (2 à 4 px selon la taille). | Même mécanique par variables (`--btn-pi`, `--btn-icon-offset`) et `:has()`, sans attribut à poser. |
| Échelle de tailles | Boutons 32 / 36 / 40 / 44 / 48 px, marges 12 / 12 / 16 / 20 / 24 px, écart 6 à 8 px. Navigation : capsules de 32 px. | Même échelle (`xs` → `xl`). Mobile : 44 et 48 px pour les actions tactiles. |
| Peu de graisses (better-typography) | Graisses variables fines : 400 (texte), **450** (liens), **500** (boutons, navigation), **550** (titres de section). Jeux typographiques `cv01`, `ss03`. | Mona Sans est variable : 450 pour l'emphase, 500 pour les contrôles, 550 pour les intertitres, 650 pour les titres. Plus de 700 dans l'interface. |
| Hiérarchie par la couleur plus que par la taille | jakub.kr : titres de section à 18 px comme le corps, mais en gris (`lab 51 %`). Descriptions en gris clair après le titre. | Intertitres de section en gris, titres de liste en clair, descriptions en gris. |
| Étiquettes techniques | Annotations et compteurs en Berkeley Mono 12 px dans des capsules de 24 px. | Chiffres et étiquettes de mesure en `font-mono` système (pas de police payante). |
| Menus nés du déclencheur (better-motion) | `.popup-motion` : `transform-origin: var(--transform-origin)`, 150 ms ease-out, départ à 0,95. | Garde 0,97 (règle du skill), 200 ms à l'entrée, 150 ms à la sortie. |
| Maintenir pour confirmer | `.button:active .hold-overlay { clip-path: inset(0) ; transition 1 s linear }`, retour en 300 ms ease-out. | Nouveau `HoldButton` : « Maintenir pour supprimer », remplissage en 1 s, haptique à l'aboutissement. |
| Intertitre avec filet | « Fundamentals » suivi d'un filet qui court jusqu'au bord. | `SectionHeading` avec filet. |
| Images cerclées (better-ui) | Avatar : `outline outline-hairline -outline-offset-1`. | Déjà appliqué (`img-outline`). |

## 2. Ce que cela change dans l'agencement

1. **Coque et cellules.** Ses blocs (commande `npx`, boutons Skills et GitHub, carte de skill) sont des cellules cerclées posées dans une coque cerclée, à 4 px d'écart. C'est ce qui donne l'impression d'objets usinés. tiekMoi l'adopte pour les cartes de page, les liens à copier et les groupes de boutons.
2. **Surfaces plutôt qu'aplats.** Les boutons secondaires sont des surfaces : même fond que les cartes, avec un anneau. Ils se lisent comme des objets, pas comme des trous gris.
3. **Profondeur du bouton principal.** Le dégradé et le reflet sont presque invisibles, mais le bouton paraît en relief.
4. **Rythme vertical.** Les listes de liens ont des lignes de 37 px (4 px de marge et 29 px d'interligne), avec de grands blancs entre les sections.

## 3. Limites

- Les valeurs du thème clair d'interfaces.dev n'ont pas été relevées : le site ne servait que le thème sombre.
- Le comportement des animations est déduit des règles CSS chargées, pas observé image par image.
