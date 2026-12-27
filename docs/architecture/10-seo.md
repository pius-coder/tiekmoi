# 10 — SEO et AEO

SEO : être trouvé sur Google et Bing. AEO (Answer Engine Optimization) : être cité par les
moteurs de réponse (ChatGPT, Perplexity, Gemini, AI Overviews de Google).

## 1. La méthode de référence (Melvynx) et ce qu'on en garde

La vidéo de référence (Melvynx, outil **treg**, `treg.to`) défend une idée simple : **une IA
n'améliore le SEO que si on lui donne des données réelles**. Sans données, elle invente.

| Étape de la méthode | Ce qu'elle produit | Adaptation tiekMoi |
|---|---|---|
| 1. Brancher Search Console, récupérer 3 mois | `site.md` : pages, requêtes, impressions, CTR, positions | Identique dès que le site est indexé (pas de données avant le lancement) |
| 2. Audit technique (Google et IA trouvent-ils le site ?) | Liste de problèmes : sitemap, titres, indexation | Les fondations de la section 4 sont en place **avant** le lancement |
| 3. Recherche de mots-clés | `keywords.csv`, `serp/*.json` | Identique |
| 4. Écart avec les concurrents | `gap.csv` | Identique, concurrents en section 3 |
| 5. Visibilité IA : questions posées à ChatGPT, marque citée ou non | Rapport de visibilité | `ai-visibility.md`, mesuré chaque mois |
| 6. Brief puis corrections et contenus fondés sur ces fichiers | Modifications de code et de contenu | Une PR par lot, jamais de push direct (09) |
| 7. Garder la mémoire des runs, ne versionner que les résultats | Le « cerveau » SEO | Dossier `seo/` du dépôt (section 6) |
| 8. Relancer automatiquement | Boucle quotidienne ou hebdomadaire | Hebdomadaire, par une tâche planifiée qui ouvre une PR |

Les résultats chiffrés de la vidéo (par exemple de 100 à 800 clics en 3 mois) sont ceux de son
auteur ; ils ne sont pas vérifiés ici et ne valent pas objectif.

## 2. Deux surfaces SEO, deux stratégies

| Surface | Qui elle doit faire venir | Requêtes visées | Levier principal |
|---|---|---|---|
| **Site tiekMoi** (`/`, outils, secteurs, guides) | Des commerçants qui cherchent une solution | « créer une page pour mon commerce », « QR code pour boutique », « alternative à Linktree », « carte de visite digitale » | Contenus et outils gratuits fondés sur les données de mots-clés |
| **Pages des clients** (`/b/{slug}`) | Les clients de ces commerçants | Nom de l'établissement, « {catégorie} à {ville} », horaires, téléphone | SEO local : données structurées, qualité minimale, vitesse |

Les deux partagent le domaine `tiekmoi.com`. Des milliers de pages clients pauvres en contenu
nuiraient à la qualité perçue du domaine entier : d'où la règle d'indexation de la section 5.

## 3. Site tiekMoi : contenus et intentions

| Type de page | Exemples | Rôle | Quantité |
|---|---|---|---|
| Accueil, tarifs | `/`, `/tarifs` | Requêtes de marque et transactionnelles | 2 |
| **Outils gratuits** | `/outils/carte-de-visite-qr`, `/outils/generateur-qr-code`, `/outils/lien-whatsapp` (dans cet ordre de priorité) | Aimants à trafic, qui mènent à l'inscription (« suivez vos scans : créez votre page ») | 3, plus des options intégrées (QR code avis Google, Wi-Fi) |
| Secteurs | `/secteurs/restaurant`, `/secteurs/hotel`, `/secteurs/salon-de-coiffure` | Pages d'atterrissage par métier, avec de vraies pages clients en exemple (avec leur accord). Elles servent à **convertir** et à être citées par les IA, et s'appuient sur la demande locale mesurée | 10 à 20, classés par la demande locale (`seo/backlog.md` §2) |
| Guides | `/guides/fiche-google-business-profile`, `/guides/whatsapp-business`, `/guides/qr-code-menu-restaurant` | Réponses complètes à des questions réelles (Search Console, questions posées aux IA) | Selon le backlog |
| Comparatifs | `/comparatifs/tiekmoi-vs-linktree`, `/comparatifs/alternatives-linktree` | Requêtes « alternative à » et « vs » | 3 à 5 |

Marché : **Cameroun** (Q8). Requêtes en français d'abord, avec les villes (Douala, Yaoundé,
Bafoussam, Garoua…) ; Google en français, pays `CM` pour les données de mots-clés et de SERP.

### Ce que la recherche de la phase 1 a montré (2026-12-21)

Données : `seo/` (volumes Google Ads via DataForSEO, difficulté Serpstat sur la base Google
Cameroun, 15 SERP, 10 questions à ChatGPT). Elles corrigent ou précisent ce document sur cinq points.

- **Les requêtes « outil » en français sont faibles au Cameroun** : « générateur qr code » 30
  recherches par mois, « carte de visite digitale » 10, « alternative linktree » 10,
  « créer une page entreprise » 10. Le volume est sur les formes courtes ou **anglaises** :
  « qr code » 880, « qr code generator » 720, « carte de visite » 720, « linktree » 880. Les
  titres des outils sont donc bilingues (« Générateur de QR code gratuit · QR code generator »).
- **La carte de visite passe devant le générateur de QR code** : SERP faible (Pinterest,
  Facebook, TikTok) et difficulté 38, contre des géants mondiaux et une difficulté 50 pour le
  QR code.
- **Les secteurs ne se choisissent pas sur des requêtes de commerçants** (« site web
  restaurant » 10, presque nulles) mais sur la **demande des clients finaux** : « restaurant
  douala » 2 900, « pharmacie de garde yaoundé » 8 100, « hotel douala » 880. Cette demande se
  gagne avec les pages clients `/b/` (§5) et fournit les arguments des pages secteur. Les SERP
  locales sont faibles : pages sociales, annuaires, difficulté 4 à 27.
- **La plus forte requête « commerçant » est Google Business Profile** (« google my business »
  22 200, « google business profile » 8 100) : un guide la vise, et l'onboarding y renvoie (§5).
- **Les AI Overviews s'affichent sur la plupart des requêtes mesurées**, et ChatGPT cite des
  acteurs camerounais quand ils existent : l'AEO compte dès le lancement.

Concurrents suivis dans `gap.csv` et `seo/concurrents.md` : Linktree, Beacons, Google Business
Profile ; annuaires camerounais **maligah.com**, **goafricaonline.com**, **cameroun24.net**,
**lefisk.cm** (ils captent les requêtes de nom d'entreprise) ; cartes de visite NFC/QR
(**Taaply**) ; menus QR (**MenuQreator**, **Daily Menu**, **Zeat**, cités par ChatGPT) ; niches
locales **mboapharma.cm** (pharmacies de garde) et **afriqpnb.com** (menus et prix).

Règles de contenu :

- **Pas de pages générées en masse.** Google sanctionne la production de contenu à grande
  échelle sans valeur propre (politique « scaled content abuse »). Chaque page répond à une
  intention mesurée et apporte quelque chose d'unique : outil, exemple réel, donnée.
- **Réponse d'abord** : le premier paragraphe répond à la question ; tableaux et listes pour
  les comparaisons (c'est ce que les moteurs de réponse citent).
- **Date de mise à jour visible** et contenus rafraîchis quand les positions baissent.
- Contenus en **modules TypeScript typés** dans `src/content/` (D-035) : titre, description, requête visée,
  date, réponse, sections, FAQ, liens. Un agent les écrit dans une PR ; la route, le sitemap, `llms.txt`
  et le JSON-LD suivent. MDX reste possible plus tard (dépendance `@mdx-js/rollup` à approuver).
- **Chaque chiffre est vérifiable** : un test compare les volumes affichés à `seo/keywords.csv`. Un fait sur un
  autre produit porte sa date de relevé et n'est écrit qu'après consultation de la source.

## 4. Fondations techniques (dans l'architecture)

| Élément | Implémentation | Statut |
|---|---|---|
| Métadonnées | Metadata API (`app/layout.tsx`, `app/(marketing)/page.tsx`) : `metadataBase` = `SITE_URL`, modèle de titre `%s · tiekMoi`, `alternates.canonical`, Open Graph, Twitter, `app/icon.svg` | **En place (accueil)** |
| Sitemap | `app/sitemap.ts` : accueil, tarifs, index et 13 pages de contenu, depuis `src/content/index.ts` ; les pages `/b/` indexables s'ajouteront depuis D1 (T-016) | **En place** / À faire (`/b/`) |
| robots.txt | `app/robots.ts` : autorise `/`, `/b/` ; interdit `/app`, `/admin`, `/api`, `/s/`, `/design` ; déclare le sitemap | **En place** |
| Robots d'IA | **Tous autorisés** (Q9, D-017), recherche et entraînement, sur tout le site public. `robots.ts` ne les interdit pas. Zone `tiekmoi.com` vérifiée le 2026-12-21 : aucun robot bloqué dans AI Crawl Control > Security, et « Bot Preference Sync » désactivé (aucun ajout Cloudflare en tête du robots.txt, Content Signals non définis) | **Décidé, en place** |
| `llms.txt` | `app/llms.txt/route.ts` : résumé et liens, tirés des mêmes contenus. Effet non prouvé | **En place** |
| Données structurées | `src/features/marketing/json-ld.tsx` (accueil), `src/lib/seo/structured-data.ts` (`BreadcrumbList`, `Article`, `FAQPage`, plus `WebApplication` pour les outils et `ItemList` pour les index), `src/features/public-page/json-ld.tsx` (`LocalBusiness`) ; `<` échappé | **En place** |
| Images de partage | `opengraph-image.tsx` par page client et par contenu | Proposé, **à vérifier** sur Workers |
| Redirections | `www` → apex (`proxy.ts`), anciens slugs → 301, page supprimée → 410, pas de slash final | Proposé |
| Vitesse | Polices auto-hébergées (Mona Sans), coquille marketing RSC sans JS ; cache pages publiques (03 §3) et `IMAGES` à activer sur `/b/*`. Cibles : LCP < 2,5 s, CLS < 0,1, INP < 200 ms | **Partiel** |
| Indexation rapide | À la publication : `revalidateTag`, puis IndexNow (Bing, Yandex) via Crawler Hints de Cloudflare ou un appel direct | Proposé |
| Search Console | Propriété `sc-domain:tiekmoi.com` validée par DNS TXT dans Cloudflare et connectée en lecture seule à treg (n° 52326) | **En place** |
| Bing Webmaster Tools | Import depuis Search Console. Bing alimente plusieurs moteurs de réponse (Copilot ; ChatGPT s'appuie en partie sur son index) | Proposé |

Code : `src/lib/seo/` contient les constructeurs de métadonnées et de schema.org, et le calcul du
score de qualité des pages clients ; `src/features/seo/` les composants.

## 5. Pages clients `/b/{slug}`

**Règle d'indexation (RG-19)** : une page est indexable seulement si elle est publiée, que
son propriétaire n'a pas coché « ne pas référencer », et qu'elle atteint le **seuil de
qualité** : nom, catégorie, description d'au moins 150 caractères, adresse ou téléphone, au
moins une image. Sinon : `<meta name="robots" content="noindex">` et absence du sitemap.
L'éditeur affiche ce seuil comme une check-list (« votre page peut apparaître sur Google »).

| Élément | Règle |
|---|---|
| Titre | `{Nom} · {Catégorie} à {Ville}` |
| Description | Accroche, sinon début de la description |
| JSON-LD | `LocalBusiness` ou son sous-type selon la catégorie (`Restaurant`, `HairSalon`, `Store`…) : `name`, `address`, `telephone`, `url`, `image`, `openingHoursSpecification` (depuis `page_hours`), `sameAs` (réseaux), `geo` si connu |
| Canonical | `https://tiekmoi.com/b/{slug}` |
| Badge « Créé avec tiekMoi » | Lien en `rel="nofollow"` : les liens répétés dans le gabarit de milliers de pages relèvent des liens artificiels selon Google. La valeur du badge est la notoriété, pas le PageRank. |
| Liens entrants | L'onboarding propose de mettre le lien dans la fiche Google Business Profile et la bio Instagram : liens naturels vers chaque page |
| Annuaires | Pas d'annuaire `{ville}/{catégorie}` au lancement. Seulement quand une ville a assez de pages indexables, avec une sélection éditoriale (décision à part) |

Impact sur le schéma (05) : colonne `page.seo_noindex` et règle RG-19.

## 6. Le « cerveau » SEO dans le dépôt

```text
seo/
├── README.md            # comment lire et mettre à jour ces fichiers
├── site.md              # dernier état : pages, requêtes, impressions, CTR, positions
├── keywords.csv         # mot-clé, volume, difficulté, intention, page cible, statut, source
├── serp/                # <mot-clé>.json : top 10 au moment du run
├── gap.csv              # concurrent, mot-clé, sa position, la nôtre
├── concurrents.md       # concurrents suivis et leur visibilité par domaine
├── ai-visibility.md     # questions testées, moteur, tiekMoi cité ?, concurrents cités
├── backlog.md           # actions classées par impact × effort, liées aux PR
└── runs/
    └── 2027-01-04.md    # ce qui a été fait, coût, hypothèse, mesure prévue à J+28
```

- On versionne des **résultats**, pas des exports bruts volumineux.
- Chaque run note l'hypothèse et la date de mesure. Le run suivant vérifie si la
  modification a aidé, puis la garde ou l'annule.
- Une skill `.agents/skills/seo-loop/` décrit la procédure pour que n'importe quel agent
  la rejoue de la même façon.

## 7. Boucle hebdomadaire pilotée par IA

```mermaid
flowchart LR
  T["Tâche planifiée<br/>chaque lundi"] --> C["Collecte<br/>Search Console, Bing,<br/>mots-clés, SERP, IA"]
  C --> B["Mise à jour<br/>seo/*.md, *.csv"]
  B --> M["Mesure des runs<br/>précédents (J+28)"]
  M --> P["Backlog priorisé"]
  P --> A["Agent : corrections<br/>et contenus"]
  A --> PR["PR seo/AAAA-MM-JJ<br/>+ preview + CI"]
  PR --> H["Revue humaine<br/>merge"]
  H --> D["Déploiement<br/>+ IndexNow"]
  D -.-> T
```

- **Hebdomadaire** plutôt que quotidien : les positions bougent lentement, et un site neuf n'a
  pas assez de données pour une boucle quotidienne.
- L'agent ouvre une PR vers `dev` ; il ne pousse jamais sur `dev` ni sur `main` (09).
- Budget plafonné (D-018) : **10 $** pour la recherche initiale (une fois), **2 $ par run**
  hebdomadaire, **10 $ par mois** tout compris. Un run qui atteint son plafond s'arrête et note
  dans `runs/` ce qui n'a pas été fait ; aucun dépassement sans l'accord du propriétaire. Le
  rechargement du solde treg est fait par le propriétaire.
- **En attendant la recharge, le plafond réel est le solde : 1 $.** Sources gratuites d'abord,
  puis les endpoints treg les moins chers ; arrêt à 0,90 $ dépensés ; le reste est reporté dans
  `backlog.md` avec son coût estimé.

### Utilisation de treg

- Le CLI `treg` (installé dans `~/.local/bin`) et son skill Claude Code sont la seule voie
  d'accès. Le jeton vit dans `~/.treg/config.json` (droits 600), **jamais dans le dépôt**, ni
  dans un fichier `.env`, ni dans `seo/`.
- Le serveur MCP n'est pas enregistré : `treg mcp install` écrirait le jeton dans la
  configuration de chaque agent de la machine. Le CLI suffit.
- Avant tout appel payant : `treg catalog get <id>` pour lire le prix, puis le coût est noté
  dans `runs/`. Les appels Search Console sont gratuits une fois le compte Google connecté.
- Équipe : `my-team-ryvr11`. Le solde se lit avec `treg balance`.
- Search Console est connecté à treg en **lecture seule** (connexion n° 52326, propriété
  `sc-domain:tiekmoi.com`, validée le 2026-12-21). L'accès couvre toutes les propriétés du compte
  Google ; les appels doivent viser `sc-domain:tiekmoi.com`.

### Sources de données

| Source | Coût | Données | Statut |
|---|---|---|---|
| Google Search Console (API) | Gratuit | Requêtes, pages, positions, CTR, indexation | Indispensable |
| Bing Webmaster Tools (API) | Gratuit | Idem pour Bing | Indispensable |
| Analytics tiekMoi (07) | Inclus | Inscriptions venant de la recherche, conversion par page d'atterrissage | Indispensable |
| **treg** (outil de la vidéo) | Paiement à l'appel | Agrégateur : DataForSEO, Serpstat, SE Ranking, Perplexity, visibilité IA, Search Console (gratuit avec son propre compte) ; skills comme REA-SEO | **Retenu** (D-011) : équipe `my-team-ryvr11`, CLI installé |
| DataForSEO en direct | Paiement à l'appel | Volumes, SERP, backlinks, concurrents | Option (Q10) |
| Connecteur ChatSEO (disponible dans cette session Claude) | Selon l'abonnement ChatSEO | Audit de page, opportunités et stratégie de mots-clés à partir de Search Console | Option, utile après l'indexation |
| Tests manuels ChatGPT, Perplexity, Gemini | Gratuit | Visibilité IA sur 20 questions fixes | Mensuel |

## 8. KPIs SEO

| KPI | Source | Cible initiale |
|---|---|---|
| Impressions et clics organiques | Search Console | Tendance croissante mois après mois |
| Position moyenne sur les requêtes cibles (`keywords.csv`) | Search Console | Top 10 sur 5 requêtes transactionnelles à 6 mois |
| Pages indexées ÷ pages soumises | Search Console | > 90 % |
| Inscriptions venant de la recherche | Événement `user_signed_up` + source de la première visite | Suivi dès le lancement |
| Pages clients ayant au moins une impression | Search Console, filtre `/b/` | > 50 % des pages indexables |
| Taux de citation IA | `ai-visibility.md` | tiekMoi cité sur au moins 3 des 20 questions à 6 mois |
| Core Web Vitals (mobile) | Search Console, Lighthouse CI | 100 % des URLs en « bon » |

## 9. Calendrier

| Phase | Quand | Contenu |
|---|---|---|
| 0. Fondations | Avec le premier sprint | Section 4 entière, propriétés Search Console et Bing, réglage des robots d'IA sur Cloudflare |
| 1. Recherche | Avant d'écrire le site vitrine | Mots-clés, SERP, écart concurrentiel → choix des outils, secteurs et guides |
| 2. Lancement | Ouverture | Accueil, tarifs, 3 outils, 5 secteurs, 3 guides, 2 comparatifs : **construits le 2026-12-22**, en ligne sur dev ; reste : pages clients indexables (T-016) et mise en production |
| 3. Boucle | Après 4 à 8 semaines de données Search Console | Boucle hebdomadaire de la section 7 |
| 4. Annuaires locaux | Quand la densité de pages le justifie | Décision séparée, selon les données |
