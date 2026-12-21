# Appels treg de la boucle SEO

Prix lus avec `treg catalog get <id>` le 2026-12-21. **Relire le prix avant chaque appel** :
il peut changer. Garder les réponses brutes dans le dossier scratchpad, jamais dans le dépôt.

Préfixe commun à tous les appels payants :

```bash
treg --json call <id> --method POST -H 'Idempotency-Key: tiekmoi-<étape>-<date>' \
  -H 'X-Treg-Route-Max-Cost: <plafond de l’appel>' --data @body.json
```

`--json` imprime `{"result": …, "_treg": {"charged_micro", "call_id", …}}` : noter
`charged_micro` (micro-dollars) et `call_id` dans `seo/runs/`.

| Besoin | Endpoint | Prix | Corps / paramètres |
|---|---|---|---|
| Search Console | `google-search-console` (outil de l'équipe) | Gratuit | `treg call google-search-console webmasters/v3/sites/sc-domain%3Atiekmoi.com/searchAnalytics/query --method POST --data '{"startDate":"…","endDate":"…","dimensions":["page","query"]}'` |
| Volumes Google Ads (≤ 1 000 mots-clés) | `dataforseo.google.keywords.volume` | 0,063–0,09 $ par appel, quel que soit le nombre de mots-clés : **grouper** | `[{"keywords":[…],"location_code":2120,"language_code":"fr"}]` ; sans `language_code` = toutes langues |
| Volumes Google Ads gratuits | `google-ads.google.keywords.volume`, `google-ads.google.keywords.ideas` | Gratuit | Exige un compte Google Ads connecté (`treg connections connect --provider google-ads`), geste du propriétaire |
| Difficulté + volume + intention | `serpstat.google.keywords.volume` | 0,0005 $ par mot-clé **trouvé** | `{"method":"SerpstatKeywordProcedure.getKeywordsInfo","id":"1","params":{"keywords":[…],"se":"g_cm","withIntents":true}}` |
| Difficulté (si Serpstat ne connaît pas) | `seranking.google.keywords.volume` | 0,00179 $ par mot-clé renvoyé | `--query source=cm`, corps `{"keywords":[…]}` |
| Top 10 Google | `crawl4ai.google.serp.organic` | 0,00048 $ par page de 10 | `--query 'q=…' --query country=cm --query language=fr --query num=10` (+ `location=Douala` pour une SERP locale) |
| Visibilité de domaines | `serpstat.google.domain.overview` | 0,0025 $ par domaine | `{"method":"SerpstatDomainProcedure.getDomainsInfo","id":"1","params":{"domains":[…],"se":"g_cm"}}` |
| Mots-clés d'un concurrent | `serpstat.google.domain.ranked_keywords` | 0,0005 $ par ligne : **fixer `size`** | `{"method":"SerpstatDomainProcedure.getDomainKeywords","id":"1","params":{"domain":"…","se":"g_cm","size":100,"sort":{"traff":"desc"}}}` |
| Liens entrants | `serpstat.web.backlinks.summary` | 0,0025 $ par domaine | voir `treg catalog get` |
| ChatGPT | `cloro.ai-search.chatgpt.scrape` | 0,002 $ par réponse | `{"prompt":"…","country":"CM","include":{"searchQueries":true}}` ; 15 à 50 s par question : un appel à la fois |
| Gemini | `cloro.ai-search.gemini.scrape` | 0,0016 $ | voir `treg catalog get` |
| Google AI Mode | `crawl4ai.google.serp.ai_mode` | 0,00015 $ | voir `treg catalog get` |
| AI Overviews | `litescrape.google.serp.ai_overview` | 0,00015 $ | voir `treg catalog get` |

## Pièges vus au premier run

- DataForSEO peut répondre « limite de débit » (`40202`) : non facturé ; attendre une minute
  et relancer avec une **nouvelle** clé d'idempotence.
- Une boucle `while read` sur un fichier : rediriger l'entrée de `treg` (`< /dev/null`) et
  s'arrêter à la première sortie vide.
- Connexion coupée : regarder `treg calls` et `treg balance`. Un appel facturé dont la réponse
  est perdue se rejoue avec **la même** clé : treg rend la réponse stockée (`replay: true`),
  sans refacturer.
- Serpstat ne connaît pas la plupart des requêtes de longue traîne au Cameroun (66 sur 277) :
  laisser la difficulté vide plutôt que l'inventer.
