import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig((ctx) => {
  const isStaging = ctx.mode === "staging";

  return {
    worker: defineWorker({
      name: isStaging ? "tiekmoi-staging" : "tiekmoi",
      entrypoint: "vinext/server/fetch-handler",
      compatibilityDate: "2026-12-20",
      // Staging is attached to staging.tiekmoi.com; production stays on workers.dev
      // until the marketing site is ready to bind tiekmoi.com.
      ...(isStaging ? { domains: ["staging.tiekmoi.com"] } : {}),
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
