# tiekmoi

La page entreprise qui tient dans un QR code, en SaaS, pour les commerces du Cameroun.
Site : <https://tiekmoi.com>.

Stack : vinext (App Router Next.js 16 sur Vite 8), Cloudflare Workers, D1, Tailwind CSS v4,
Base UI. L'architecture cible est décrite dans [`docs/architecture/`](docs/architecture/README.md).

## Commandes

```bash
bun install
bun run dev        # serveur de développement
bun run build      # build du Worker
bun run start      # aperçu local du Worker
bunx cf workers types && bunx tsc --noEmit   # types
```

Le déploiement (`bun run deploy`) se fait par la CI, pas à la main (voir `docs/architecture/09-ci-cd.md`).

## Pour les agents

Lire `AGENTS.md`, puis `.agents/memory/decisions.md`, puis le document de
`docs/architecture/` qui concerne la tâche.
