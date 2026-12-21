## Résumé

<!-- Décrivez brièvement le changement et son objectif. Base par défaut : `dev` (seule `dev` ouvre une PR vers `main`). -->

- Fiche de tâche liée : `docs/tasks/T-NNN.md` (ou N/A)

## Architecture et documentation

- [ ] `docs/architecture/` relu avant implémentation (et mis à jour si nécessaire)
- [ ] `.agents/memory/decisions.md` mis à jour si nouvelle règle/décision

## Impact

- **Migrations D1 :** Aucune / `migrations/...` (expand/contract vérifié)
- **Permissions touchées (04 §3) :** Aucune / ...
- **Tags de cache invalidés :** Aucun / ...
- **Bindings / `cloudflare.config.ts` :** Aucun / ...

## Vérifications

- [ ] `bun run check` passe localement (`typecheck`, `lint`, `format:check`, `check:arch`, `test`, `tokens --check`, `build`)
- [ ] Preview Cloudflare vérifiée (lien ci-dessous / commentaire CI)
- [ ] Vérification visuelle mobile (`375 px`) et bureau (`1440 px`), thèmes clair et sombre, si changement d'interface
