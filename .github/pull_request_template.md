## Résumé

<!-- Décrivez brièvement le changement et son objectif. -->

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

- [ ] `bun run check` passe localement (`typecheck`, `lint`, `format:check`, `check:arch`, `build`)
- [ ] Preview Cloudflare vérifiée (lien ci-dessous / commentaire CI)
- [ ] Captures d'écran jointes si changement d'interface
