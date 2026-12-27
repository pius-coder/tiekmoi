---
name: seo-loop
description: >-
  Runs tiekmoi's data-first SEO/AEO loop: collects Search Console, keyword, SERP,
  competitor and AI-answer data through the treg CLI within the D-018 spend caps,
  updates the seo/ brain (keywords.csv, serp/, gap.csv, ai-visibility.md, backlog.md,
  runs/), checks earlier runs at D+28, and ships changes only as a pull request. Use for
  "run the SEO loop", "weekly SEO run", "keyword research", "SERP check", "AI
  visibility", "update seo/", "lancer la boucle SEO". Do not use for writing app code
  unrelated to SEO, for deploying, or for topping up the treg balance.
---

# Boucle SEO / AEO (hebdomadaire)

Référence : `docs/architecture/10-seo.md` (§3, §6, §7), décisions D-010, D-011, D-016, D-017,
D-018 dans `.agents/memory/decisions.md`. Lire `seo/README.md` avant de toucher `seo/`.

## Règles fixes

- **Sortie uniquement par PR** : branche `seo/AAAA-MM-JJ`, PR vers `dev`, jamais de push direct
  sur `dev` ni `main` (AGENTS.md). Ne pas déployer.
- **Solde** : tant que le propriétaire n'a pas rechargé treg, le total dépensé ne doit pas dépasser
  0,90 $ sur le solde de 1 $ (D-018). Vérifier `treg balance` et le dernier `runs/` avant tout appel.
- **Plafonds D-018** : 2 $ par run hebdomadaire, 10 $ par mois tout compris, 10 $ une fois pour
  la recherche initiale. Au plafond : arrêter, noter dans `runs/` ce qui n'a pas été fait.
  Aucun dépassement sans accord du propriétaire. Ne jamais lancer `treg topup`.
- **treg uniquement par le CLI** (`~/.local/bin/treg`, équipe `my-team-ryvr11`). Jamais
  `treg mcp install`. Le jeton reste dans `~/.treg/config.json` : ne jamais le copier dans le
  dépôt, un `.env` ou `seo/`.
- **Avant chaque appel payant** : `treg catalog get <id>` pour lire le prix. Préférer les
  endpoints les moins chers et grouper (un appel de volumes pour toute la liste).
- `treg balance` avant et après chaque lot ; chaque appel et son coût vont dans `runs/`.
- Envoyer un `Idempotency-Key` sur chaque appel ; après une coupure, **rejouer avec la même
  clé** au lieu de payer à nouveau (vérifier d'abord `treg calls`).
- Marché : Cameroun, français d'abord. DataForSEO `location_code` 2120 + `fr` ; Serpstat
  `g_cm` ; SERP `country=cm`, `language=fr`.
- Versionner des résultats lisibles, jamais les réponses brutes (dans le dossier scratchpad).

## Étapes

1. `git switch -c seo/AAAA-MM-JJ` depuis `origin/dev` à jour ; lire `seo/backlog.md` et le dernier
   `seo/runs/*.md`.
2. **Collecte gratuite** : Search Console (3 derniers mois, gratuit) :
   ```bash
   treg call google-search-console webmasters/v3/sites/sc-domain%3Atiekmoi.com/searchAnalytics/query \
     --method POST --data '{"startDate":"…","endDate":"…","dimensions":["page","query"]}'
   ```
   Puis Bing Webmaster Tools quand il sera configuré. Mettre à jour `seo/site.md`.
3. **Mesure J+28** : pour chaque hypothèse d'un run d'il y a 28 jours ou plus, comparer
   positions et clics ; noter « gardé » ou « annulé » dans le nouveau run.
4. **Collecte payante, dans le plafond** (ordre : le moins cher d'abord) : volumes des
   nouvelles requêtes, SERP des pages qui bougent, `gap.csv` d'un concurrent, et une fois par
   mois les 20 questions de `ai-visibility.md`. Commandes et prix : `./references/treg-calls.md`.
5. **Mise à jour du cerveau** : `keywords.csv` (colonnes et statuts du README), `serp/`,
   `gap.csv`, `ai-visibility.md`, puis `backlog.md` trié par impact × effort.
6. **Actions** : appliquer au plus un lot du backlog (corrections de métadonnées, contenus `src/content/*.ts`
   dans `src/content/`) en suivant `vinext-feature` pour le code. Pas de pages générées en masse
   (10-seo §3).
7. **Journal** : `seo/runs/AAAA-MM-JJ.md` selon `./references/run-template.md` (appels, coûts,
   soldes, hypothèses, date de mesure J+28).
8. **PR** : titre `chore(seo): run AAAA-MM-JJ`, description = résumé du run, coût total, lien
   vers le journal. Fusion en squash vers `dev` une fois la CI verte.
