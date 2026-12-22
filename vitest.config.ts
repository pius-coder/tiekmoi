import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

/* Tests des composants du UI Kit, dans happy-dom. Séparé de vite.config.ts, qui porte le
   plugin Cloudflare : les tests n'ont besoin ni de workerd ni de vinext. */
export default defineConfig({
  plugins: [react()],
  resolve: {
    /* Mêmes alias que tsconfig.json : les routes à la racine, tout le reste dans src/. L'ordre compte. */
    alias: [
      { find: /^@\/app\//, replacement: fileURLToPath(new URL("./app/", import.meta.url)) },
      { find: /^@\//, replacement: fileURLToPath(new URL("./src/", import.meta.url)) },
      /* `next` n'est pas installé : le vrai code de vinext, pour tester `notFound()` et ses codes. */
      {
        find: "next/navigation",
        replacement: fileURLToPath(new URL("./node_modules/vinext/dist/shims/navigation-errors.js", import.meta.url)),
      },
    ],
  },
  test: {
    environment: "happy-dom",
    setupFiles: ["./tests/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}", "app/**/*.test.{ts,tsx}", "tests/**/*.test.{ts,tsx}"],
    css: false,
    restoreMocks: true,
  },
});
