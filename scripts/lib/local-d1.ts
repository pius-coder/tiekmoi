/**
 * Une vraie base D1 sur cette machine (workerd, par Miniflare), pour les tests et pour le jeu de
 * données local. Avec `persist`, c'est la base que `bun run dev` ouvre ; sans, une base vide en
 * mémoire.
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { Miniflare } from "miniflare";

const ROOT = path.resolve(import.meta.dirname, "../..");
export const MIGRATIONS_DIR = path.join(ROOT, "migrations");
/** Même table de suivi que `cf d1 migrations apply`. */
const TRACKING_TABLE = "d1_migrations";

export interface LocalD1 {
  d1: D1Database;
  dispose(): Promise<void>;
}

export async function openLocalD1({ persist = false } = {}): Promise<LocalD1> {
  const miniflare = new Miniflare({
    ...(persist ? { resourcePersistencePath: path.join(ROOT, ".cloudflare/state/v3") } : {}),
    workers: [
      {
        config: {
          /* La base locale porte le nom du binding et celui du Worker : ce sont ceux de
             cloudflare.config.ts, sinon on ouvrirait une autre base que `bun run dev`. */
          name: "tiekmoi",
          compatibilityDate: "2026-12-20",
          env: { DB: { type: "d1" } },
          manifest: {
            mainModule: "index.mjs",
            modules: {
              "index.mjs": { type: "esm", contents: "export default { fetch: () => new Response(null) };" },
            },
          },
        },
      },
    ],
  });
  const d1 = (await miniflare.getD1Database("DB")) as unknown as D1Database;
  return { d1, dispose: () => miniflare.dispose() };
}

export function migrationFiles(): string[] {
  return readdirSync(MIGRATIONS_DIR)
    .filter((file) => file.endsWith(".sql"))
    .sort();
}

/** Découpe un fichier de migration : repères de Drizzle, ou point-virgule en fin de ligne. */
export function splitStatements(source: string): string[] {
  return source
    .split("--> statement-breakpoint")
    .flatMap((block) => block.split(/;[ \t]*(?:\r?\n|$)/))
    .map((statement) => statement.replace(/^\s*--.*$/gm, "").trim())
    .filter(Boolean);
}

/** Applique les migrations absentes, dans l'ordre ; chacune passe en entier ou pas du tout. */
export async function applyLocalMigrations(d1: D1Database, only: (file: string) => boolean = () => true) {
  await d1
    .prepare(
      `CREATE TABLE IF NOT EXISTS ${TRACKING_TABLE} (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE, applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL)`,
    )
    .run();
  const { results } = await d1.prepare(`SELECT name FROM ${TRACKING_TABLE}`).all<{ name: string }>();
  const done = new Set(results.map((row) => row.name));
  const applied: string[] = [];
  for (const file of migrationFiles()) {
    if (done.has(file) || !only(file)) continue;
    const statements = splitStatements(readFileSync(path.join(MIGRATIONS_DIR, file), "utf8"));
    await d1.batch([
      ...statements.map((statement) => d1.prepare(statement)),
      d1.prepare(`INSERT INTO ${TRACKING_TABLE} (name) VALUES (?1)`).bind(file),
    ]);
    applied.push(file);
  }
  return applied;
}
