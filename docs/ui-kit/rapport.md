# Rapport de preuves : UI Kit tiekMoi (21 décembre 2026)

> Document historique : il décrit le kit au 21 décembre 2026. Les chemins ont été mis à jour, pas les chiffres. L'état
> actuel est dans [`08-ui-kit.md`](../architecture/08-ui-kit.md) et sur `/design`.

Branche `feat/ui-kit-polish`, tirée de `feat/ui-kit` (`8cbf4e4`). Catalogue vivant : `/design`.

Ce rapport montre, pour chaque demande, ce qui a été fait et la preuve qui va avec : capture, test ou mesure. Les captures sont dans [`captures/`](captures/).

## 1. Ce qui était demandé, et où en est chaque point

| Demande | Fait | Preuve |
|---|---|---|
| UI Kit sur shadcn Base UI, à la manière d'Apple | Composants sur `@base-ui/react` 1.10 ; aucun paquet Radix | test `kit-rules` : « aucun composant Radix » |
| Composants iOS 26/27, **sans Liquid Glass** | Interrupteur capsule 64 × 28, segmenté en capsule, lignes de 52 px, menus à icône en tête et rayon 26, champs en capsule, feuilles flottantes à boutons ronds × et ✓, barre de navigation sans fond plein, barre d'onglets flottante | captures `kit-controles-ios27`, `kit-menu-ouvert`, `kit-feuille-*` ; test `kit-rules` : « aucun Liquid Glass » |
| Matière : flou givré simple | `material-*` : fond translucide et flou ; aucune réfraction, aucun reflet | `src/styles/globals.css` |
| Ndop en touches discrètes, pas en tissu plein | Coin de page, coin de carte et de couverture, jonctions entre sections, flèche, cercle, souligné, tampon | captures `kit-touches-ndop`, `kit-haut-de-page-coin-ndop` ; tests « Touches Ndop » |
| Les vrais motifs du ndop | 9 motifs relevés sur vos photos de référence | planche `ndop-correspondance-motifs.png` (section 2) |
| Textures mates (« pas de verre sur les étoffes ») | Teinte, puis grain de sable par-dessus ; aucun flou | test : « décor seul, mat » (aucune classe `blur` ni `backdrop`) |
| Étudier les skills de Jakub **et** ce qu'il applique | Relevé mesuré sur interfaces.dev et jakub.kr (REA et styles calculés) | [`analyse-interfaces-dev.md`](analyse-interfaces-dev.md) |
| Étudier uizze.com | Annotations relevées : traits de 1,5 à 5 px, opacité 12 à 40 %, inclinées de 3 à 6°, jamais cliquables | section 3, captures `uizze-*` |
| De vrais tests sur tous les composants | 54 tests, 7 fichiers, tous verts | section 4 |
| Que tout marche | Types, lint, format, architecture, contrastes et build verts | section 4 |

## 2. Motifs : le ndop réel face au kit

![Correspondance des motifs](captures/ndop-correspondance-motifs.png)

En haut, un échantillon découpé dans vos photos de référence. En bas, le rendu réel de `NdopMotifGlyph` dans `/design`.

| # | Motif | Où il apparaît sur vos photos |
|---|---|---|
| 1 | Roue aux rayons effilés | Panneaux bleus (Glotelho, mur bleu) |
| 2 | Cercle partagé par la croix | Ndop de Batié (noir) |
| 3 | Grand losange à feuilles | Colonnes centrales de tous les ndop |
| 4 | Marches et méandres | Ndop de Batié, à côté des losanges |
| 5 | Spirale carrée | Vêtement à carrés (Instagram) |
| 6 | Dents de crocodile | Bordure basse du ndop Glotelho |
| 7 | Chaîne de perles | Bandes horizontales (photo TikTok) |
| 8 | Champ de points | Fonds des panneaux |
| 9 | Étoile à huit branches | Carrés de la photo TikTok |

Dans les touches (coins, marques), le trait est **cousu** : un pointillé à bouts ronds, `5.5 3.2`. C'est le geste du ndop, dont les motifs sont cousus au raphia avant la teinture puis décousus.

## 3. uizze.com : ce qu'on en reprend

![uizze, flèches](captures/uizze-fleches.jpg)

| Ce que fait uizze (mesuré dans le navigateur) | Équivalent tiekMoi |
|---|---|
| Flèches dessinées vers les contrôles (SVG d'un seul trait, 1,5 à 4 px, inclinées) | `NdopArrow` (courbe, boucle, vers le bas), trait cousu |
| Liaisons ondulées entre les chiffres (`foreground/12`, 5 px) | `NdopJunction` vertical, avec un losange au milieu |
| Cercle autour de « 15+ » | `NdopEncircle` |
| Souligné ondulé sous « Lifetime » | `NdopUnderline` en dents de crocodile, couleur or |
| Grille pâle dans le fond du haut de page | `NdopTexture` dans le coin haut droit, effacé vers le contenu |

![Touches Ndop dans le kit](captures/kit-touches-ndop.jpg)

![Coin Ndop en haut de page](captures/kit-haut-de-page-coin-ndop.jpg)

## 4. Vérifications automatiques

Lancées dans le worktree le 21 décembre 2026 :

| Commande | Résultat |
|---|---|
| `bun run typecheck` | 0 erreur |
| `bun run lint` (oxlint, avertissements bloquants) | 0 erreur |
| `bun run format:check` | tous les fichiers conformes |
| `bun run check:arch` | dépendances, frontières d'imports et lockfile conformes |
| `bun run tokens --check` | 33 couleurs dans sRGB, 54 paires au-dessus de leur seuil WCAG |
| `bun run test` | **54 tests verts** (7 fichiers) |
| `bun run build` | build du Worker terminé |

Les deux nouveaux contrôles (`test`, `tokens --check`) sont ajoutés à la CI (`.github/workflows/ci.yml`) et à `bun run check`.

### Ce que vérifient les tests

| Fichier | Ce qui est prouvé |
|---|---|
| `button.test.tsx` | Clic, haptique au clic, état « en cours » (libellé gardé, `aria-busy`, clics ignorés, focus conservé), désactivé, échelle 32 à 48 px, pression à 0,97, centrage optique automatique, maintien d'une seconde (souris et clavier) |
| `controls.test.tsx` | Interrupteur (état annoncé, clavier, désactivé, haptique), case à cocher (coche, état mixte, tracé animé), segmenté (onglets nommés, clic, flèches du clavier) |
| `forms.test.tsx` | Champ relié à son libellé et à sa description, 17 px (pas de zoom iOS), bouton Effacer, erreur annoncée avec icône, zone de texte extensible, sélecteur |
| `overlays.test.tsx` | Menu (ouverture, action, origine au déclencheur, sortie plus rapide), menu contextuel (clic droit, haptique), alerte (nom, description, Annuler), feuille (titre, ordre fermer/valider), Île (succès, une Île avec action ne disparaît pas) |
| `content.test.tsx` | Listes (groupe nommé, ligne cliquable, séparateur aligné sur le texte), coque et cellules (rayon + 4 px), affichage (badge, avatar, progression, jauge), barre d'onglets, barre de navigation, touches Ndop (motifs, coin dense près de l'angle, rendu identique au serveur, marques cachées aux lecteurs d'écran) |
| `interaction.test.tsx` | Appui long (480 ms, annulé au-delà de 10 px de déplacement, clic absorbé, menu natif bloqué, équivalent clavier), haptique Android, réglage pour couper, haptique iPhone par l'interrupteur natif |
| `tests/kit-rules.test.ts` | Aucune capsule avec `corner-shape` (voir plus bas), aucune `transition-all`, aucune couleur brute, aucun Liquid Glass, aucun Radix |

## 5. Vérifications visuelles

| Écran | Capture |
|---|---|
| Boutons (capsules, relief, coque et cellules) | ![](captures/kit-boutons.jpg) |
| Contrôles iOS 26/27 | ![](captures/kit-controles-ios27.jpg) |
| Champs en capsule, erreur | ![](captures/kit-champs.jpg) |
| Menu ouvert (icône en tête, rayon 26) | ![](captures/kit-menu-ouvert.jpg) |
| Feuille sur ordinateur, en sombre (la page recule) | ![](captures/kit-feuille-bureau-sombre.jpg) |
| Feuille sur mobile (poignée, flottante) | ![](captures/kit-feuille-mobile.jpg) |
| Île avec action | ![](captures/kit-ile.png) |
| iPhone, en sombre | ![](captures/kit-iphone-sombre.jpg) |
| Haut de page, mobile (375 px) | ![](captures/kit-mobile-haut.jpg) |

## 6. Défauts trouvés en route, et corrigés

1. **Capsules rendues en rectangles arrondis.** `corner-shape: squircle` sur une capsule (`rounded-full`) donne un rectangle arrondi dans Chrome. Il est retiré de toutes les capsules, et une règle de test l'empêche de revenir.
2. **Coin de carte trop lourd.** La première version couvrait la moitié de la carte d'un gris sale. Le grain, la teinte et l'étendue ont été réduits.
3. **Pastille du segmenté qui glissait au chargement.** Elle n'anime plus qu'après un geste.
4. **Ponctuation renvoyée à la ligne après un mot souligné.** La phrase de démonstration a été reformulée.
5. **Test haptique iPhone.** `aria-hidden` est désormais un vrai attribut, pas une propriété.

## 7. Limites

- **Haptique sur iPhone** : vérifiée par test (l'interrupteur natif est bien basculé), mais pas sur un vrai iPhone. Elle dépend d'iOS 18 ou plus.
- **Captures mobiles** : faites en émulation 375 × 812 dans Chromium, pas sur un vrai téléphone. Le déploiement sur un vrai appareil est le chantier de l'autre session.
- **Une police manuscrite** comme celle de uizze, pour un mot dans un titre, n'est pas ajoutée : ce serait une dépendance de plus, à décider.
- Le thème clair d'interfaces.dev n'a pas été relevé : le site ne servait que le thème sombre.
