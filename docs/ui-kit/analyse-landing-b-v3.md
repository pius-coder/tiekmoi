# Analyse : landing et page commerce, version 3

Relevé du 2026-12-22. Il complète [`analyse-interfaces-dev.md`](analyse-interfaces-dev.md), qui reste la référence pour les boutons, ombres et rayons.

**Méthode.** Les 152 adresses de la liste ont été ouvertes dans Chrome 158 à 1440 × 900 et 375 × 812, avec défilement. Pour chacune : captures, tailles et graisses de texte, rayons, transitions, courbes, animations en cours, règles `:active`. Les 28 pages 21st.dev coupées par le réseau au premier passage ont été rejouées, sans échec. Les gestes de sept pages (clic, chargement, défilement) ont été observés image par image. Limites : on a vu les démonstrations de 21st.dev sur leurs pages, pas leur code ; dans les catégories, une partie des vignettes ne s'est pas chargée, et les listes « gallery » et « footer » s'arrêtent à une demande de compte.

On prend les règles et l'esprit. Aucun code, texte ni image de ces sites n'est repris.

## 1. Ce que disent les références

### Le profil TikTok (capture du propriétaire), le haut seulement

| Ce qui marche | La règle derrière | Chez nous |
|---|---|---|
| La couverture n'a pas de bord : elle se dissout dans la page, et le nom est posé sur la zone fondue. | Pas de frontière entre l'image et l'identité. | Fondu par masque, avec le nom dans la zone fondue, jamais sous un filet. |
| Le logo est rond, cerclé, et chevauche couverture et page. | Un seul objet relie les deux plans. | L'anneau devient utile : il porte le statut ouvert et la part de journée écoulée. |
| Trois chiffres, valeur forte et libellé gris. | On lit la valeur, puis le libellé. | Des **faits qui aident à venir** (ouvert jusqu'à, prix de départ, repère), pas des compteurs de vanité. |
| Une action pleine, une grise, une ronde. | Une seule action pleine par écran. | WhatsApp plein, appel gris, itinéraire rond, partage en haut. |
| Bio d'une ligne, puis le contenu. | L'essentiel tient au-dessus de la pliure. | Même densité, mais **le bas est à nous** : onglets utiles à un commerce. |

La grille de vidéos, les stories cerclées et l'identifiant `@…` sont propres à TikTok : on les retire.

### laravel.cm

| Ce qui marche | La règle derrière | Chez nous |
|---|---|---|
| La carte du Cameroun est dessinée en deux traits : région pleine et contour pointillé décalé. | Une illustration locale vaut mieux qu'un visuel générique. | Des scènes de Douala et de Yaoundé, pas une carte seule. |
| Filets pointillés, bandeaux d'intitulé, trame de points. | Une structure visible donne l'impression d'un objet construit. | Déjà pris en v2, trop littéralement. En v3 la structure vient des scènes. |
| Le mot géant en points du pied de page. | Une signature en fin de page récompense celui qui descend. | À garder pour la fin de page. |

### numzer0.store (le site du propriétaire)

- Le téléphone arrive d'abord. L'île grandit, puis le titre sort du flou, puis les boutons. **L'ordre d'entrée raconte.**
- Le bas du téléphone s'efface dans la page : l'objet n'est pas posé, il émerge.
- Les cartes illustrées relient de vrais logos par des filets fins. Peu de choses, bien alignées.

### uizze.com

- Flèches, mots soulignés et annotations à la main désignent **une chose précise**.
- Les lettres vibrent en deux images (`steps(2)`, environ 0,5 s, décalées) : c'est vivant sans être fluide.
- Les flèches qui convergent servent de transition entre deux sections. Chez nous, une section doit mener à la suivante.

### jakub.kr et interfaces.dev

| Règle écrite | Ce qui est mesuré sur ses sites | Chez nous |
|---|---|---|
| Titre en `balance`, paragraphe en `pretty` | Appliqué partout | Déjà fait |
| Peu de graisse | Grand titre 40 px en **400**, accueil 24 px en **450**, texte 18 px en 400 | Nos titres sont en **650** : on descend vers 540 à 580 |
| Entrées en petits groupes | 900 ms, départ 8 px plus bas, flou 8 px, 200 ms d'écart | Même recette, plus courte sur mobile |
| Sorties plus discrètes que les entrées | Course réduite, fondu, flou 4 px | Feuilles, menus, visionneuse |
| Animations interruptibles | Transitions CSS pour les gestes, images clés pour les séquences jouées une fois | Tout geste peut être repris en cours de route |
| Changement d'onglet par découpe | `clip-path` en 200 ms, le texte change de couleur au bord exact de la pastille | Notre indicateur d'onglet |
| Ressort sans rebond | Courbe `linear()` calculée, 1 s pour une carte entière | De vrais ressorts en CSS, sans dépendance |
| Icône qui en remplace une autre | Échelle 0,25 → 1, opacité, flou 4 px → 0 | Copier, enregistrer, partager |
| Pression | 0,97 en 200 ms, jamais sur un contrôle désactivé | Déjà fait |
| Images cerclées | Contour de 1 px, décalé de −1 px | Déjà fait |
| Moins, c'est mieux | « Animer quelque chose et bien l'animer sont deux choses différentes » (*Less is more, more or less*) | Chaque animation doit dire quelque chose, sinon on l'enlève |

Règles de lint qui nous concernent : `touch-action` sur tout élément tiré, `inert` sur ce qui est caché, pas de survol collé au doigt, colonnes en `minmax(0,1fr)`, défilement contenu dans les superpositions.

### Apple, Human Interface Guidelines

- **Feuilles** : crans moyen et grand, poignée, balayage vers le bas pour fermer, une seule feuille à la fois. Pour une photo, préférer le plein écran à la feuille : **notre visionneuse actuelle, dans une feuille, va contre cette règle.**
- **Mouvement** : bref, précis, il suit le doigt, peut s'annuler, et n'est jamais le seul signal.
- **Activités en direct** : seulement pour ce qui a un début et une fin, jamais pour de la publicité, marges concentriques. L'île du téléphone montrera donc une commande en cours ou « ferme dans 20 min », pas une réclame.

### 21st.dev (29 catégories, 50 composants)

| Famille | Ce qu'on retient | Ce qu'on laisse |
|---|---|---|
| Téléphones | Bas qui se fond, cadre fin, plusieurs écrans en retrait derrière celui du milieu | Les cadres noirs épais, sans boutons ni reflet |
| Île | La pastille se transforme : la forme grandit d'abord, le texte arrive ensuite | Les îles qui affichent « loading » sans raison |
| Onglets | Pastille qui glisse, halo de survol qui suit la souris, ligne qui ramène l'onglet choisi à l'écran | Les onglets qui changent de largeur et décalent leurs voisins |
| Galeries | La vignette grandit jusqu'au plein écran et **revient à sa place** quand on la tire vers le bas | Effets WebGL arc-en-ciel, trop lourds en 3G |
| Reçu, ticket, carte de visite | Des objets qu'on manipule : le reçu s'imprime ligne à ligne, le talon se détache, la carte se retourne | Les reflets holographiques |
| Grilles illustrées | Le contenu se lève un peu au survol, l'action apparaît | Les grilles où toutes les cases bougent |
| Chiffres | Les chiffres roulent, l'écart s'affiche à côté | Les compteurs qui montent sans raison |

## 2. Critique franche de nos pages actuelles

**Page commerce**

1. **Les photos n'en sont pas.** Les six images de démonstration sont des dégradés flous : ni pain, ni plat, ni salle. C'est la première cause de l'effet « pas fini ».
2. **Trois habillages de la même page.** Mêmes blocs, même ordre, même liste en bas ; seul le haut change.
3. **Le haut est un calque de TikTok** : stories, `@identifiant`, icône de grille, grille bord à bord.
4. « 3 Photos » et « 7j/7 » occupent la meilleure place sans aider à décider.
5. **Trois actions se disputent l'écran** : bouton WhatsApp vert, grand bouton bleu vers WhatsApp, puis dock avec Partager en plein. Deux boutons font la même chose.
6. Les onglets n'en sont pas : ce sont des ancres. Ni geste, ni indicateur, ni clavier.
7. Le dock flottant recouvre le contenu, et « Whats… » est tronqué dans le style Vitrine.
8. Au défilement, rien ne se passe : le nom disparaît et on ne sait plus chez qui on est.
9. Les horaires sont un tableau. On doit chercher sa ligne puis calculer.
10. La carte Google reste claire en thème sombre et ne montre pas les repères qu'on donne vraiment ici.
11. Sur ordinateur, une colonne de téléphone perdue au milieu d'un écran vide.

**Landing**

1. Titres en 650, serrés : le texte pèse.
2. Le téléphone montre trois fois la même page NumZer0, en tout petit, dans un carrousel.
3. Les six cartes de fonctions ont la même taille d'illustration et le même ton : rien ne domine.
4. Le numéro, le motif et l'intitulé de chaque bandeau disent la même chose que le titre juste dessous.
5. Au chargement, les cartes « Trois étapes » sont vides tant que l'animation n'a pas joué.
6. À 375 px, la carte du formulaire dépasse le bord droit : elle finit à 420 px (mesuré).
7. Le ndop est dispersé (coins, soulignements, cercle, flèches, tampons, bandeaux) : une touche partout ne se remarque plus.

## 3. Ce que la version 3 garde comme règles

1. **Une idée par page**, pas une collection d'effets.
2. **Un état réel à l'écran** : l'heure de Douala, ouvert ou fermé, la prochaine ouverture.
3. **Le geste d'abord** : balayer les onglets, tirer la photo pour fermer, défiler le téléphone.
4. **Une seule action pleine** par écran.
5. **Une touche de ndop par écran**, à un endroit qui a un sens.
6. Titres en 540 à 580, texte en 400, valeurs en 550.
7. Rien d'animé qui relance la mise en page : `transform`, `opacity`, `clip-path`, `filter`.
8. **De vraies photos**, sous licence libre, avec auteur et source notés.

## 4. Ce que j'ajoute, sans qu'on l'ait demandé

| Ajout | Pourquoi |
|---|---|
| **Commande composée** : on touche les articles, le total monte, WhatsApp s'ouvre avec le message déjà écrit | C'est ainsi qu'on commande ici ; aucun paiement ni compte à créer |
| **Plan des repères** : un plan dessiné à partir de « en face », « à côté », « après » | Une adresse se donne par repères. Lisible en sombre et sans carte Google, donc léger en 3G |
| **Bande de la semaine** : les heures ouvertes en barres, avec l'aiguille de maintenant | On voit la réponse au lieu de la calculer |
| **Prochaine ouverture** en clair, et rappel dans la barre repliée | Le client sait s'il doit venir |
| **Moyens de paiement** (MTN MoMo, Orange Money, espèces) | Première question au comptoir |
| **Visionneuse plein écran** avec retour de la photo à sa place | Le geste qu'on connaît sur iPhone |
| **Mise en page ordinateur** à deux colonnes | Un lien partagé s'ouvre aussi au bureau |

## 5. Le choix du propriétaire (2026-12-22)

Trois directions ont été rendues (La rue, Le comptoir, Le quartier). Il a choisi de **garder la landing en ligne et de l'améliorer**, en y ajoutant ce qui lui plaisait dans chacune : l'enseigne « Ouvert », le reçu et le chevalet QR, les tuiles du comptoir, le haut du Ndolé d'Or, les rubriques Accès et À propos, la section « Du trottoir à votre porte ». Il a demandé les logos MoMo et Orange Money, le trajet Yango, et une meilleure gestion des couleurs.

### Couleurs : écarts mesurés et corrections

| Règle (better-colors) | Avant | Maintenant |
|---|---|---|
| Une couleur, un sens | Indigo pour les boutons, les motifs, la carte, les barres, les numéros | Indigo pour l'action et l'actif ; motifs en `decor` |
| Une teinte par rampe de neutres | 263 en clair, 268 en sombre | 263 partout, chroma ≤ 0,012 |
| Une seule action pleine par vue | Six tuiles d'icônes pleines en cinq teintes | Tuiles neutres cerclées |
| Statuts à plus de 15° les uns des autres | Ambre à 65–75°, or à 78–85° | Ambre à 45–60°, or à 87° |
| Accent moins vif en sombre | Chroma 0,17 dans les deux thèmes | 0,145 en sombre, texte à 0,09 |
| Aplats | Accent vif sur tout un bloc | `panel`, indigo profond (contraste ≥ 7) |
| Un jeton par rôle | Couleurs en dur (papier, bulle, téléphone) | `paper`, `chat-out`, `decor`, vérifiés par test |

### Trajet Yango

Yango publie pour ses partenaires un lien `https://yango.go.link/route` qui ouvre l'application avec la destination, ou sa page de commande si elle n'est pas installée ([documentation](https://yango.com/en_int/partner-program/documentation/)). Aucune clé n'est nécessaire et la position du client reste dans l'application Yango. Afficher le prix de la course sur la page demanderait une clé d'API donnée par Yango.
