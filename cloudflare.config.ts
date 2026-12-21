import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig((ctx) => {
  const isDev = ctx.mode === "dev";

  return {
    worker: defineWorker({
      name: isDev ? "tiekmoi-dev" : "tiekmoi",
      entrypoint: "vinext/server/fetch-handler",
      compatibilityDate: "2026-12-20",
      domains: isDev ? ["dev.tiekmoi.com"] : ["tiekmoi.com", "www.tiekmoi.com"],
      workersDev: true,
      previewUrls: true,
      observability: {
        enabled: true,
      },
      assets: {
        htmlHandling: "none",
        notFoundHandling: "none",
        runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
      },
      env: {
        ASSETS: bindings.assets(),
        IMAGES: bindings.images(),
        // Base D1 : liste d'attente du lancement d'abord (migrations/0001), puis le schéma
        // complet de 05-merise.md. Créée automatiquement au premier déploiement.
        DB: bindings.d1({ name: isDev ? "tiekmoi-dev-db" : "tiekmoi-db" }),
      },
    }),
  };
});
