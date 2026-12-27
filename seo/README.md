# seo/ — le « cerveau » SEO de tiekmoi

Ce dossier garde les **résultats** de la boucle SEO/AEO fondée sur les données
(`docs/architecture/10-seo.md`, décision D-010). Un agent lit ces fichiers avant de proposer
une page, une correction ou un contenu, et les met à jour à chaque run. Il ne contient
**aucun jeton** ni export brut volumineux (D-011).

Procédure complète d'un run : `.agents/skills/seo-loop/SKILL.md`.

## Fichiers

| Fichier | Contenu | Mis à jour |
|---|---|---|
| `site.md` | Dernier état du site : pages publiées, requêtes, impressions, CTR, positions (Search Console, Bing) | Chaque run |
| `keywords.csv` | Liste maîtresse des mots-clés, avec volume, difficulté, intention, page cible, statut, source | Chaque run qui touche des mots-clés |
| `serp/<mot-clé>.json` | Top 10 Google d'un mot-clé au moment du run (organique, pack local, « Autres questions », recherches associées) | Quand on remesure une SERP |
| `gap.csv` | Écart avec les concurrents : qui se classe où sur quel mot-clé, et notre position | Chaque run |
| `concurrents.md` | Liste des concurrents suivis et leur visibilité par domaine | Mensuel |
| `ai-visibility.md` | Les 20 questions fixes posées aux moteurs de réponse : tiekmoi cité ou non, qui est cité | Mensuel |
| `backlog.md` | Actions priorisées (impact × effort), liées aux PR ; ce qui reste à faire et son coût | Chaque run |
| `runs/AAAA-MM-JJ.md` | Journal d'un run : appels, coûts, hypothèses, mesure prévue à J+28 | Un fichier par run |

## `keywords.csv`

En-tête : `mot-clé,volume,difficulté,intention,page cible,statut,source`.

- **volume** : recherches mensuelles moyennes au Cameroun. Vide = aucune donnée (le fournisseur
  ne connaît pas la requête ; ce n'est pas forcément zéro). Les volumes Google Ads sont arrondis
  par paliers (10, 20, 30, 40, 50, 70, 90, 110, 140…) ; « 10 » veut dire « 10 ou moins ».
- **difficulté** : score Serpstat de 0 à 100 sur la base Google Cameroun (`g_cm`). Vide = non
  mesurée. Lecture : < 20 facile, 20–40 moyenne, > 40 forte.
- **intention** : classement manuel d'après la SERP observée et les intentions Serpstat.
  `outil` (veut faire quelque chose tout de suite), `info` (veut une réponse ou un guide),
  `commerciale` (compare des solutions), `navigation` (cherche une marque ou une appli précise),
  `locale` (cherche un commerce près de lui).
- **page cible** : la page du site qui vise la requête. `/b/* · /secteurs/<x>` = demande des
  clients finaux, servie par les pages clients `/b/{slug}` ; elle sert aussi à choisir et
  argumenter la page secteur. `—` = aucune page.
- **statut** :
  - `retenu` : requête principale d'une page à créer ;
  - `secondaire` : couverte par une page retenue (même intention) ;
  - `signal-secteur` : demande locale mesurée ; classe les secteurs, vise les pages clients ;
  - `veille` : volume trop faible ou inconnu, à remesurer avec Search Console ;
  - `écarté` : hors cible (marque tierce, téléchargement d'appli, autre intention).
- **source** : codes séparés par `;` puis la date de la mesure.
  - `vol=dfs` : DataForSEO, volumes Google Ads (`location_code` 2120 Cameroun, langue `fr`) ;
  - `vol=sst` : Serpstat, base `g_cm` (utilisé quand DataForSEO n'a pas mesuré la requête) ;
  - `kd=sst` : difficulté Serpstat `g_cm` ;
  - `autocomplete` : requête issue des suggestions Google (`hl=fr`, `gl=cm`), sans donnée chiffrée.

## `serp/<mot-clé>.json`

Nom de fichier : le mot-clé en minuscules, sans accents, espaces remplacés par `-`.
Champs : `keyword`, `date`, `country`, `language`, `device`, `source`, `treg_call_id`,
`cost_usd`, `blocks` (blocs affichés par Google), `organic` (position, domaine, URL, titre),
`local_pack`, `people_also_ask`, `related_searches`, `tiekmoi_position` (`null` tant que le
site n'est pas classé). Les extraits (snippets) ne sont pas conservés.

## `gap.csv`

En-tête : `concurrent,mot-clé,volume,sa position,la nôtre,url,source`.
`la nôtre` est vide tant que tiekmoi n'est pas classé. Sources : `serp-crawl4ai` (SERP
mesurées dans `serp/`) et `serpstat-g_cm` (mots-clés classés d'un domaine concurrent).

## Règles

- On versionne des résultats lisibles, jamais les réponses brutes des API ni le jeton treg.
- Toute donnée chiffrée porte sa source et sa date.
- Chaque run note son coût et ses hypothèses dans `runs/` ; le run suivant vérifie à J+28 si la
  modification a aidé, puis la garde ou l'annule.
- Les modifications arrivent par PR sur une branche `seo/AAAA-MM-JJ`, jamais sur `main`.
