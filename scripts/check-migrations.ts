/**
 * Le schéma et les migrations disent-ils la même chose ? (`bun run db:check`, en CI sur chaque PR)
 *
 * Compare src/lib/db/schema.ts à la dernière photo prise par Drizzle Kit : un écart veut dire que la
 * migration n'a pas été générée. Vérifie aussi que chaque fichier SQL est au journal, et
 * qu'aucune migration ne supprime la liste d'attente, qui contient de vraies inscriptions (D-034).
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { generateSQLiteDrizzleJson } from "drizzle-kit/api";
import * as schema from "../src/lib/db/schema";

const DIR = path.resolve(import.meta.dirname, "../migrations");
const readJson = (file: string) => JSON.parse(readFileSync(path.join(DIR, "meta", file), "utf8"));

const errors: string[] = [];
const journal = readJson("_journal.json") as { entries: { idx: number; tag: string }[] };
const tags = journal.entries.map((entry) => `${entry.tag}.sql`);
const files = readdirSync(DIR)
  .filter((file) => file.endsWith(".sql"))
  .sort();

if (!isDeepStrictEqual(tags, files)) {
  errors.push(
    `Journal et fichiers SQL différents :\n    journal  ${tags.join(", ")}\n    fichiers ${files.join(", ")}`,
  );
}

const last = journal.entries.at(-1);
if (last) {
  const snapshot = readJson(`${String(last.idx).padStart(4, "0")}_snapshot.json`);
  /* Aller-retour JSON : le schéma calculé contient des `undefined`, que la photo n'a pas. */
  const current = JSON.parse(JSON.stringify(await generateSQLiteDrizzleJson(schema)));
  const names = new Set([...Object.keys(snapshot.tables), ...Object.keys(current.tables)]);
  const changed = [...names].filter((name) => !isDeepStrictEqual(snapshot.tables[name], current.tables[name]));
  if (changed.length) {
    errors.push(
      `src/lib/db/schema.ts a changé sans migration (${changed.join(", ")}) : lancer \`bun run db:generate\``,
    );
  }
}

for (const file of files) {
  const source = readFileSync(path.join(DIR, file), "utf8").replace(/^\s*--.*$/gm, "");
  if (/(DROP\s+TABLE|DELETE\s+FROM)[^;]*\bwaitlist_entry\b/i.test(source)) {
    errors.push(`${file} supprime des lignes de waitlist_entry, qui contient de vraies inscriptions (D-034)`);
  }
}

if (errors.length) {
  console.error(`✗ Migrations :\n  - ${errors.join("\n  - ")}`);
  process.exit(1);
}
console.log(`✓ Migrations : ${files.length} fichiers, identiques au schéma`);
