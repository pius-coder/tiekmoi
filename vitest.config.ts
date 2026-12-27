import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

/* Deux familles de tests, séparées de vite.config.ts, qui porte le plugin Cloudflare :
   - « interface » : composants et logique, dans happy-dom ;
   - « d1 » : les fichiers *.d1.test.ts, dans Node, contre une vraie D1 locale (workerd). */
const D1_TESTS = "**/*.d1.test.ts";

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
    css: false,
    restoreMocks: true,
    projects: [
      {
        extends: true,
        test: {
          name: "interface",
          environment: "happy-dom",
          setupFiles: ["./tests/setup.ts"],
          include: ["src/**/*.test.{ts,tsx}", "app/**/*.test.{ts,tsx}", "tests/**/*.test.{ts,tsx}"],
          exclude: [D1_TESTS, "node_modules/**"],
        },
      },
      {
        extends: true,
        test: {
          name: "d1",
          environment: "node",
          include: ["src/**/*.d1.test.ts", "scripts/**/*.d1.test.ts"],
          /* workerd démarre une fois par fichier. */
          hookTimeout: 30_000,
        },
      },
    ],
  },
});
