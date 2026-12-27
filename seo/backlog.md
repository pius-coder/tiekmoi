# Backlog SEO / AEO

Dernière mise à jour : **2026-12-27** (runs `runs/2026-12-21.md` et `runs/2026-12-27.md`).
Marché : Cameroun, Google en français (`CM`, `fr`).

Sources des chiffres (détail dans `keywords.csv` et `README.md`) :
**dfs** = DataForSEO, volumes Google Ads (Cameroun, langue fr) ; **sst** = Serpstat, base
Google Cameroun (`g_cm`), volumes et difficulté 0–100 ; **SERP** = top 10 mesuré dans `serp/` ;
**IA** = réponses ChatGPT de `ai-visibility.md`. « n/d » = non mesuré.

Priorité = impact × effort. Impact : volume mesuré, difficulté, rôle AEO et conversion.
Effort : travail de produit et de contenu. La colonne PR reste vide tant que rien n'est livré.

## Ce que disent les données

1. **Les requêtes « outil » en français pèsent peu au Cameroun.** « générateur qr code » : 30
   recherches par mois, « carte de visite digitale » : 10, « alternative linktree » : 10 (dfs).
   Les volumes utiles sont sur des formes courtes ou anglaises : « qr code » 880,
   « qr code generator » 720, « carte de visite » 720, « linktree » 880 (dfs).
2. **La plus grosse demande est locale** : des clients qui cherchent un commerce.
   « pharmacie de garde yaoundé » 8 100, « restaurant douala » 2 900, « restaurant yaoundé »
   1 900, « hotel douala » 880 (dfs). Ce n'est pas une cible des pages `/b/` : la pharmacie de garde
   cherche une liste, pas un commerce (voir `runs/2026-12-27.md` §2). Ces requêtes servent à
   argumenter les secteurs, pas à cibler.
3. **Les SERP locales sont faibles** : pages Facebook, Instagram, TikTok et annuaires
   (goafricaonline, fresha, tripadvisor). Difficulté Serpstat 4 à 27 sur les requêtes
   restaurant et pharmacie. Un pack local s'affiche sur 3 des 5 SERP locales mesurées
   (« salon de coiffure douala » : 8 résultats sur 10 sont des pages Instagram, TikTok ou Facebook).
4. **Les annuaires captent les requêtes de nom d'entreprise.** Exemples : maligah.com 8e sur
   « tchop et yamo » (2 400), goafricaonline.com 2e sur « jumia cameroun » (880) (sst). Une
   page tiekmoi tenue par l'entreprise elle-même devrait pouvoir passer devant : hypothèse H2,
   à mesurer après le lancement (§5).
5. **Google Business Profile est la plus forte requête « commerçant »** : « google my business »
   22 200 (KD 37), « google business profile » 8 100. La SERP est surtout navigationnelle
   (business.google.com). Un guide peut viser les questions et l'AEO.
6. **Les AI Overviews sont présents sur la plupart des requêtes mesurées** (Serpstat les
   détecte sur 48 des 66 mots-clés connus). ChatGPT cite des acteurs camerounais quand ils
   existent (`ai-visibility.md`) : l'AEO compte dès le lancement.

## 1. Outils gratuits (3 retenus + 2 options intégrées)

| Rang | Page | Requête cible | Volume | Difficulté | Requêtes du groupe (volume cumulé) | SERP observée | Impact | Effort | Source | PR |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `/outils/carte-de-visite-qr` | carte de visite | 720 | 38 | carte de visite professionnelle 260 (KD 37), modèle carte de visite 210 (KD 29), business card 140 (KD 41), carte de visite design 110 → ≈ 1 450 | Faible : Pinterest, Facebook, TikTok, Instagram, Etsy ; aucun outil local | Fort | Moyen | dfs, sst, SERP | Livré le 2026-12-22 |
| 2 | `/outils/generateur-qr-code` | qr code generator · qr code | 720 · 880 | 50 · n/d | qr code gratuit 110, générateur qr code gratuit 50, créer un qr code 40, générateur qr code 30 → ≈ 1 830 | Forte : QRCode Monkey, Canva, Adobe, QR Code Generator. Titre bilingue (« Générateur de QR code gratuit · QR code generator ») ; angle unique : **QR code suivi** (scans comptés via lien court) | Fort | Moyen | dfs, sst, SERP | Livré le 2026-12-22 |
| 3 | `/outils/lien-whatsapp` | lien whatsapp | 140 | 14 | whatsapp link 260 (KD 29), qr code whatsapp 40, créer un lien whatsapp 20 → ≈ 460 | Moyenne : FAQ WhatsApp + outils étrangers (respond.io, wassenger, spurnow) ; aucun acteur camerounais. ChatGPT explique `wa.me/237…` sans outil (IA, question 3) | Moyen | Faible | dfs, sst, SERP, IA | Livré le 2026-12-22 |
| opt. | Option du générateur : QR code « avis Google » | qr code avis google | 0 | n/d | qr code pour avis google 0, qr code google maps 10 | — | Faible | Faible | dfs | |
| opt. | Option du générateur : QR code Wi-Fi | qr code wifi | 10 | n/d | — | — | Faible | Faible | dfs | |

Le **menu QR code** ne justifie pas un outil à part (« qr code menu restaurant » 10, « menu
digital » 10, dfs) : il devient un guide et un argument de la page secteur restaurant.

## 2. Secteurs (20, classés par demande locale mesurée et adéquation)

« Demande locale » = somme des volumes mesurés des requêtes `{secteur} {ville}` de
`keywords.csv` (statut `signal-secteur`). C'est un ordre de grandeur, pas un nombre de
personnes. Les requêtes « commerçant » des secteurs (« site web restaurant » 10,
« logiciel restaurant cameroun » sans donnée) sont quasi nulles : la page secteur sert
surtout à **convertir** et à être citée par les IA. Ses arguments viennent de cette demande
(« 2 900 recherches par mois pour “restaurant douala” »).

| Rang | Secteur → page | Requête locale principale | Volume | Difficulté | Demande locale mesurée | Remarque | Source |
|---|---|---|---|---|---|---|---|
| 1 | Restaurant, fast-food, snack → `/secteurs/restaurant` | restaurant douala | 2 900 | 17 | 6 060 (+ « restaurant » générique 22 200, sst) | Pack local ; SERP : Tripadvisor, Petit Futé, Facebook, afriqpnb | dfs, sst, SERP |
| 2 | Hôtel, auberge → `/secteurs/hotel` | hotel douala · hotel kribi | 880 · 880 | 43 · 36 | 3 320 | SERP : comparateurs d'hôtels et pages Facebook | dfs, sst, SERP |
| 3 | Pharmacie → `/secteurs/pharmacie` | pharmacie de garde yaoundé | 8 100 | 4 | 13 660 | La demande porte sur la **liste des pharmacies de garde** (mboapharma.cm, guidesante.cm) ; une page de pharmacie seule n'y répond pas → piste « annuaire de garde » en phase 4, décision à part | dfs, sst, SERP |
| 4 | Salle de sport → `/secteurs/salle-de-sport` | salle de sport douala · yaoundé | 260 · 260 | n/d | 520 | SERP : 5 pages Facebook sur 9 + pack local : très accessible | dfs, SERP |
| 5 | Salon de coiffure, barbier → `/secteurs/salon-de-coiffure` | salon de coiffure douala | 140 | n/d | 260 | SERP : Fresha, puis 8 pages Instagram, TikTok ou Facebook sur 10, goafricaonline + pack local ; commerces très présents sur Instagram : adéquation forte | dfs, SERP |
| 6 | Cabinet dentaire → `/secteurs/cabinet-dentaire` | dentiste douala | 170 | 18 | 430 | | dfs, sst |
| 7 | Location de voiture → `/secteurs/location-de-voiture` | location voiture yaoundé | 210 | 17 | 420 | | dfs, sst |
| 8 | Agence de voyage, transport → `/secteurs/agence-de-voyage` | agence de voyage douala | 140 | 9 | 140 (+ requêtes de marque des agences de bus : « men travel douala » 1 900, « buca voyages » 1 600, sst) | Les annuaires captent ces requêtes de marque | dfs, sst |
| 9 | Agence immobilière → `/secteurs/agence-immobiliere` | agence immobilière yaoundé · douala | 140 · 140 | 10 · 16 | 320 | | dfs, sst |
| 10 | Institut de beauté, spa, onglerie → `/secteurs/institut-de-beaute` | spa douala | 140 | 21 | 250 | | dfs, sst |
| 11 | Clinique, laboratoire → `/secteurs/clinique` | clinique douala | 110 | n/d | 230 | Santé : contenu à relire avec soin | dfs |
| 12 | Notaire, avocat → `/secteurs/cabinet-juridique` | notaire douala | 110 | 3 | 140 | | dfs, sst |
| 13 | Supermarché → `/secteurs/supermarche` | supermarché yaoundé | 70 | 10 | 140 | | dfs, sst |
| 14 | Auto-école → `/secteurs/auto-ecole` | auto ecole | 480 | n/d | n/d par ville | Volume générique vu via les annuaires (goafricaonline 5e, maligah 7e) | sst |
| 15 | Garage, lavage auto → `/secteurs/garage` | garage automobile douala | 70 | n/d | 110 | | dfs |
| 16 | Boutique (prêt-à-porter, téléphones) → `/secteurs/boutique` | boutique de prêt à porter | 260 | n/d | 70 (Douala) | Volume générique via goafricaonline | dfs, sst |
| 17 | Quincaillerie → `/secteurs/quincaillerie` | quincaillerie douala | 70 | n/d | 70 | | dfs |
| 18 | Boulangerie, pâtisserie → `/secteurs/boulangerie-patisserie` | boulangerie douala | 50 | n/d | 70 | | dfs |
| 19 | Imprimerie → `/secteurs/imprimerie` | imprimerie | 110 | n/d | 40 (Douala) | Les imprimeurs vendent aussi des cartes de visite : relais pour l'outil n° 1 | dfs, sst |
| 20 | Pressing → `/secteurs/pressing` | pressing douala | 50 | n/d | 50 | | dfs |

**Livrés le 2026-12-22 (5 secteurs du lancement, 10-seo §9)** : restaurant, hôtel, salon de coiffure, salle
de sport, institut de beauté. La pharmacie est écartée du lancement : sa demande vise les
listes de garde, pas les pages de pharmacie (voir le rang 3).

## 3. Guides

| Rang | Page | Requête cible | Volume | Difficulté | Autres requêtes | Pourquoi | Impact | Effort | Source | PR |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `/guides/fiche-google-business-profile` | google my business | 22 200 | 37 | google business profile 8 100, google business 1 300 (KD 32), mettre mon entreprise sur google maps 10 | SERP navigationnelle (business.google.com ×4) : viser les questions (« Comment créer Google My Business ? ») et l'AEO (questions 6 et 15). Lien naturel vers l'onboarding : mettre le lien tiekmoi dans la fiche | Fort | Faible | dfs, sst, SERP, IA | Livré le 2026-12-22 |
| 2 | `/guides/whatsapp-business` | différence entre whatsapp et whatsapp business | n/d | n/d | whatsapp business 33 100 (KD 69, téléchargement), catalogue whatsapp business 10 | Question posée dans la SERP ; la requête principale est un téléchargement (Play Store) que l'on ne vise pas. AEO : questions 11 et 14 | Moyen | Faible | dfs, sst, SERP | Livré le 2026-12-22 |
| 3 | `/guides/creer-site-web-gratuit-cameroun` | créer un site web gratuit | 110 | n/d | créer un site web 70 (KD 55), site web gratuit 90 (KD 68), site vitrine 40 | La SERP pose la question « Comment puis-je créer un site web au Cameroun ? » ; les constructeurs mondiaux (Wix, SiteW) dominent la requête générale. AEO : questions 9 et 17 | Moyen | Moyen | dfs, sst, SERP | |
| 4 | `/guides/qr-code-menu-restaurant` | qr code menu restaurant | 10 | n/d | menu digital 10, qr code restaurant 10 | Faible volume, mais soutient le secteur n° 1 et l'AEO (question 8 : ChatGPT cite MenuQreator, Daily Menu, Zeat) | Moyen | Faible | dfs, IA | Livré le 2026-12-22 |
| 5 | `/guides/inscrire-son-entreprise-annuaires` | annuaire entreprise cameroun | 10 | 3 | pages jaunes cameroun 70 (KD 3), annuaire cameroun 10 | AEO : question 10 (ChatGPT liste 10 annuaires, pas tiekmoi) | Faible | Faible | dfs, sst, IA | |
| 6 | `/guides/faire-connaitre-son-commerce` | comment attirer des clients | 20 | n/d | … dans un restaurant 10, … dans sa boutique 10 | AEO : questions 7 et 12 | Faible | Moyen | dfs, IA | |
| 7 | `/guides/vendre-en-ligne-cameroun` | vendre en ligne au cameroun | n/d | n/d | vente en ligne cameroun 210 (KD 21), boutique en ligne cameroun 50 | La SERP de « vente en ligne cameroun » sert des **acheteurs** (Glotelho, Iziway) : intention commerçant non mesurée | Faible | Moyen | dfs, sst, SERP | |

Pour le lancement (3 guides) : rangs 1, 2 et 4.

## 4. Comparatifs

| Rang | Page | Requête cible | Volume | Difficulté | Autres requêtes | Pourquoi | Source | PR |
|---|---|---|---|---|---|---|---|---|
| 1 | `/comparatifs/tiekmoi-vs-linktree` | linktree | 880 | n/d | linktree gratuit 10, linktree c'est quoi 10 | Requête surtout de marque, mais les questions affichées (« Linktree est-il gratuit ? », « C'est quoi un Linktree ? ») et l'AEO (question 13) sont accessibles | dfs, SERP | Livré le 2026-12-22 |
| 2 | `/comparatifs/alternatives-linktree` | alternative linktree | 10 | n/d | beacons ai 110, lien en bio 10, taplink n/d | AEO : question 4 (ChatGPT cite Taplink, Beacons, Selar, Flutterwave ; source citée : un comparatif camerounais sur econuma.com) | dfs, IA | Livré le 2026-12-22 |
| 3 | `/comparatifs/carte-nfc-ou-page-tiekmoi` | carte de visite nfc | 10 | n/d | taaply 20 | AEO : question 5 (Taaply cité). Complète l'outil n° 1 | dfs, IA | |
| opt. | `/comparatifs/fiche-google-et-page-tiekmoi` | — | n/d | n/d | — | Montrer la complémentarité (fiche Google + lien vers la page) ; à mesurer | — | |
| opt. | `/comparatifs/tiekmoi-ou-annuaire` | — | n/d | n/d | — | Maligah et Go Africa Online captent les requêtes de nom d'entreprise ; à mesurer | gap | |

Pour le lancement (2 comparatifs) : rangs 1 et 2.

## 5. Pages clients `/b/` et onboarding

| Action | Pourquoi | Source |
|---|---|---|
| Titre `{Nom} · {Catégorie} à {Ville}` et seuil de qualité (10-seo §5) appliqués dès le lancement | Les annuaires se classent sur les noms d'entreprise avec des fiches pauvres (`gap.csv`) | sst |
| JSON-LD `LocalBusiness` avec horaires, téléphone, adresse | Pack local affiché sur 3 des 5 SERP locales mesurées | SERP |
| Onboarding : coller le lien de la page dans la fiche Google et la bio Instagram | Les SERP locales sont occupées par Facebook, Instagram et TikTok ; la fiche Google alimente le pack local | SERP |

## 6. Ce qui reste à faire, et son coût

Ce run a dépensé **0,2597 $** (plafond fixé : 0,90 $). Toutes les étapes demandées sont
faites. Les étapes suivantes sortent du périmètre de ce run, ou ont été gardées pour ne pas
vider le solde : **0,7403 $**, seul budget disponible pour les premiers runs hebdomadaires
(D-018 : 2 $ par run, 10 $ par mois). Coûts lus avec `treg catalog get` le 2026-12-21.

| # | Étape | Pourquoi | Outil treg | Coût estimé |
|---|---|---|---|---|
| A | Volumes **toutes langues** et variantes anglaises, plus les ~100 requêtes de longue traîne sans volume Google Ads | Le Cameroun est bilingue ; « qr code generator » (720) dépasse déjà « générateur qr code » (30) en interface française | `dataforseo.google.keywords.volume` (≤ 1 000 mots-clés par appel) | 0,063–0,09 $ (1 appel) |
| B | Difficulté des ~210 requêtes que Serpstat ne connaît pas | La moitié des requêtes retenues n'ont pas de difficulté | `seranking.google.keywords.volume` (source `cm`, facturé par mot-clé trouvé) | ≤ 0,38 $ |
| C | Idées de mots-clés par graine (10 graines × 100 idées) | Élargir la liste au-delà des suggestions Google | `serpstat.google.keywords.ideas` | 0,50 $ |
| D | Top 10 SERP des ~25 autres requêtes retenues ou secondaires | Difficulté réelle et questions affichées pour chaque page | `crawl4ai.google.serp.organic` | 0,012 $ |
| E | SERP géolocalisées (Douala, Yaoundé) pour 20 requêtes de secteur | Les packs locaux changent selon la ville | `crawl4ai.google.serp.organic` (`location`) | 0,01 $ |
| F | Mots-clés classés de 5 autres concurrents (cameroun24.net, lefisk.cm, linktr.ee, mboapharma.cm, afriqpnb.com), 100 lignes chacun | Compléter `gap.csv` | `serpstat.google.domain.ranked_keywords` | 0,25 $ |
| G | Profil de liens entrants de 6 concurrents | Savoir quels liens obtenir (annuaires, médias) | `serpstat.web.backlinks.summary` | 0,015 $ |
| H1 | Questions 11 à 20 sur ChatGPT | Compléter la base des 20 questions | `cloro.ai-search.chatgpt.scrape` | 0,02 $ |
| H2 | 20 questions sur Gemini | Autre moteur de réponse | `cloro.ai-search.gemini.scrape` | 0,032 $ |
| H3 | 20 questions sur Google AI Mode et AI Overviews | Moteurs de Google | `crawl4ai.google.serp.ai_mode`, `litescrape.google.serp.ai_overview` | 0,006 $ |
| H4 | 20 questions sur Perplexity (API, pas l'interface grand public) | Autre moteur de réponse | `perplexity.web.answer.fast` | 0,20 $ |
| I | Mentions de marque dans les LLM | Utile seulement après le lancement | `dataforseo.ai-optimization-llm-mentions-*` | ≈ 0,10 $ par appel |
| J | Search Console et Bing Webmaster Tools | Requêtes réelles, positions, indexation | Search Console via treg (connexion 52326) ; Bing à créer | Gratuit, après 4 à 8 semaines de données |

Total A à H4 : **≈ 1,52 $** au maximum.

**Économie possible** : si le propriétaire connecte un compte Google Ads à treg
(`treg connections connect --provider google-ads`), les volumes et les idées du Keyword
Planner passent par `google-ads.google.keywords.volume` et `google-ads.google.keywords.ideas`,
**gratuits**. A et C ne coûtent alors plus rien, et le total tombe à **≈ 0,93 $**.

Ordre conseillé après rechargement : D, E et H1 (0,04 $ en tout), puis A (ou Google Ads),
puis F et G, puis B et C.
