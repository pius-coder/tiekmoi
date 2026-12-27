import { defineConfig } from "drizzle-kit";

/* Écrit les migrations seulement (`bun run db:generate`). Elles s'appliquent avec
   scripts/db.ts, en local comme par la CI : Drizzle Kit ne se connecte à aucune base. */
export default defineConfig({
  dialect: "sqlite",
  schema: "./src/lib/db/schema.ts",
  out: "./migrations",
});
