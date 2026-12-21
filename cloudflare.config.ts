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
      },
    }),
  };
});
