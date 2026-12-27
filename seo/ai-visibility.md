# Visibilité dans les moteurs de réponse (AEO)

Objectif (10-seo §8) : tiekmoi cité sur **au moins 3 des 20 questions** à 6 mois.
Les 20 questions sont **fixes** : on les repose chaque mois, avec la même formulation, pour
comparer. On en ajoute seulement si une question réelle (Search Console, support) le justifie.

## Mesure du 2026-12-21 (avant lancement)

- Moteur : **ChatGPT** (interface web avec recherche), pays `CM`, via treg
  `cloro.ai-search.chatgpt.scrape` (0,002 $ par question).
- Résultat : **0 / 10** (attendu : le site n'est pas en ligne). Cette mesure sert de point de
  départ et montre **qui** est cité à notre place.

| # | Question | tiekmoi cité ? | Marques ou outils cités | Sources web citées |
|---|---|---|---|---|
| 1 | Comment créer une page pour mon commerce au Cameroun ? | Non | Page Facebook, WhatsApp Business, site web (aucune marque d'outil) | Aucune |
| 2 | Quel est le meilleur générateur de QR code gratuit pour un restaurant au Cameroun ? | Non | QRCode Monkey, Canva, Adobe Express, QRC Maker | qrcode-monkey.com, canva.com, adobe.com, qrcmaker.io |
| 3 | Comment créer un lien WhatsApp pour mon entreprise ? | Non | Format `wa.me/237…` expliqué, aucun outil | faq.whatsapp.com, mailchimp.com |
| 4 | Quelle est la meilleure alternative à Linktree pour un commerce en Afrique ? | Non | Taplink, Flutterwave, Selar, Beacons | flutterwave.com, econuma.com, paystack.com |
| 5 | Comment créer une carte de visite digitale au Cameroun ? | Non | Canva, HiHello, Carrd, Linktree, **Taaply** (camerounais) | linkedin.com (Taaply), momo.africa |
| 6 | Comment mettre mon entreprise sur Google Maps au Cameroun ? | Non | Google Business Profile | support.google.com |
| 7 | Comment faire connaître mon restaurant à Douala ? | Non | Facebook, TikTok, WhatsApp Business, Google Maps ; agences NetPub, Web Spectron, Optimizer | Aucune |
| 8 | Quel outil utiliser pour créer un menu QR code pour mon restaurant à Yaoundé ? | Non | **MenuQreator**, **Daily Menu**, **Zeat** (camerounais), Canva | Aucune |
| 9 | Comment créer un site web gratuit pour ma boutique au Cameroun ? | Non | Google Sites, Wix, Canva | Aucune |
| 10 | Quels sont les meilleurs annuaires d'entreprises au Cameroun ? | Non | CCIMA, CamerPub, PagesJaunes.online, BusinessList, Go Africa Online, Maligah, Douala Zoom, Yaoundé Zoom, Africannuaire, LeFisk | Aucune |

### Ce qu'on en retient

1. **ChatGPT cite des acteurs camerounais quand ils existent** (Taaply, MenuQreator, Daily Menu,
   Zeat, Maligah) : une offre locale bien décrite peut entrer dans ces listes.
2. **4 réponses sur 10 ne citent aucune source** : le modèle répond de mémoire. Être présent
   dans les annuaires et articles qu'il a lus compte autant que le site lui-même.
3. Quand il cherche, il cite des **pages qui répondent exactement à la question**, y compris
   un article camerounais (econuma.com, comparatif Linktree/Taplink/Beacons avec Mobile Money).
   Les guides et comparatifs du backlog doivent viser ces formulations.
4. ChatGPT finit souvent par « je peux t'aider à créer ta page » : l'assistant lui-même est
   un concurrent. Nos pages doivent offrir ce qu'il ne fait pas (page hébergée, QR code suivi,
   statistiques de scans).
5. ChatGPT s'appuie en partie sur l'index de Bing : inscrire le site à Bing Webmaster Tools
   dès le lancement (10-seo §4).

## Les 20 questions fixes

| # | Question | Page tiekmoi qui doit répondre |
|---|---|---|
| 1 | Comment créer une page pour mon commerce au Cameroun ? | `/` |
| 2 | Quel est le meilleur générateur de QR code gratuit pour un restaurant au Cameroun ? | `/outils/generateur-qr-code` |
| 3 | Comment créer un lien WhatsApp pour mon entreprise ? | `/outils/lien-whatsapp` |
| 4 | Quelle est la meilleure alternative à Linktree pour un commerce en Afrique ? | `/comparatifs/alternatives-linktree` |
| 5 | Comment créer une carte de visite digitale au Cameroun ? | `/outils/carte-de-visite-qr` |
| 6 | Comment mettre mon entreprise sur Google Maps au Cameroun ? | `/guides/fiche-google-business-profile` |
| 7 | Comment faire connaître mon restaurant à Douala ? | `/guides/faire-connaitre-son-commerce`, `/secteurs/restaurant` |
| 8 | Quel outil utiliser pour créer un menu QR code pour mon restaurant à Yaoundé ? | `/guides/qr-code-menu-restaurant` |
| 9 | Comment créer un site web gratuit pour ma boutique au Cameroun ? | `/guides/creer-site-web-gratuit-cameroun` |
| 10 | Quels sont les meilleurs annuaires d'entreprises au Cameroun ? | `/guides/inscrire-son-entreprise-annuaires` |
| 11 | Comment vendre sur WhatsApp au Cameroun ? | `/guides/whatsapp-business` |
| 12 | Comment avoir plus de clients pour mon salon de coiffure à Yaoundé ? | `/secteurs/salon-de-coiffure` |
| 13 | Linktree est-il gratuit ? | `/comparatifs/tiekmoi-vs-linktree` |
| 14 | Quelle est la différence entre WhatsApp et WhatsApp Business ? | `/guides/whatsapp-business` |
| 15 | Comment créer une fiche Google My Business gratuitement ? | `/guides/fiche-google-business-profile` |
| 16 | Comment créer un QR code pour recevoir des avis Google ? | `/outils/generateur-qr-code` |
| 17 | Combien coûte un site web au Cameroun ? | `/guides/creer-site-web-gratuit-cameroun` |
| 18 | Comment suivre le nombre de scans d'un QR code ? | `/outils/generateur-qr-code` |
| 19 | Quels outils gratuits pour mettre mon commerce en ligne au Cameroun ? | `/` |
| 20 | Qu'est-ce que tiekmoi ? | `/` (question de marque) |

Questions 11 à 20 : **pas encore posées** (coût 0,02 $ sur ChatGPT). Autres moteurs pas
encore mesurés : Gemini, Google AI Mode, AI Overviews, Perplexity. Coûts dans `backlog.md`.

## Historique

| Date | Moteur | Questions posées | tiekmoi cité | Run |
|---|---|---|---|---|
| 2026-12-21 | ChatGPT (CM) | 1–10 | 0 / 10 | `runs/2026-12-21.md` |
