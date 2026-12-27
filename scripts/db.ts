/**
 * Base D1 : migrations et jeu de données (docs/architecture/09-ci-cd.md §4).
 *
 *   bun run db:migrate            base locale, celle de `bun run dev` (arrêter le serveur avant)
 *   bun run db:seed               base locale : migrations, puis les trois commerces de démo
 *   bun scripts/db.ts status dev          migrations en attente sur une base distante
 *   bun scripts/db.ts migrate dev         appliquées par la CI, avant le déploiement
 *   bun scripts/db.ts migrate production  idem, après avoir noté un point de retour
 *
 * À distance, tout passe par `cf` : CLOUDFLARE_API_TOKEN et CLOUDFLARE_ACCOUNT_ID sont requis.
 */
import { spawnSync } from "node:child_process";
import { createDb } from "../src/lib/db/client";
import { seedDemo } from "./lib/demo-seed";
import { applyLocalMigrations, openLocalD1 } from "./lib/local-d1";

/** Noms déclarés dans cloudflare.config.ts. */
const REMOTE_DATABASES = { dev: "tiekmoi-dev-db", production: "tiekmoi-db" } as const;
type Remote = keyof typeof REMOTE_DATABASES;

function fail(message: string): never {
  console.error(`✗ ${message}`);
  process.exit(1);
}

/** Lance `cf` et renvoie sa sortie standard ; ses messages restent visibles. */
function cf(...args: string[]): string {
  const result = spawnSync("bunx", ["cf", ...args], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "inherit"],
  });
  if (result.status !== 0) fail(`cf ${args.slice(0, 3).join(" ")} a échoué`);
  return result.stdout.trim();
}

function findDatabase(name: string): string | undefined {
  const rows = JSON.parse(cf("d1", "list", "--name", name)) as { uuid: string; name: string }[];
  /* `--name` cherche une partie du nom : « tiekmoi-db » ne doit pas trouver une autre base. */
  return rows.find((row) => row.name === name)?.uuid;
}

/** `cf d1 migrations list` renvoie les migrations absentes, en JSON. */
function pending(databaseId: string): string[] {
  const rows = JSON.parse(cf("d1", "migrations", "list", databaseId) || "[]") as { Name: string }[];
  return rows.map((row) => row.Name);
}

function remoteStatus(target: Remote) {
  const name = REMOTE_DATABASES[target];
  const id = findDatabase(name);
  if (!id) return console.log(`${name} n'existe pas encore : toutes les migrations y seront appliquées.`);
  const names = pending(id);
  console.log(names.length ? `${name}, à appliquer :\n  - ${names.join("\n  - ")}` : `${name} : à jour.`);
}

function remoteMigrate(target: Remote) {
  const name = REMOTE_DATABASES[target];
  let id = findDatabase(name);
  if (!id) {
    /* Premier déploiement : `cf deploy` rattache ensuite la base existante, par son nom. */
    cf("d1", "create", "--name", name);
    id = findDatabase(name) ?? fail(`${name} introuvable après sa création`);
  }
  if (pending(id).length === 0) return console.log(`✓ ${name} : à jour.`);
  if (target === "production") {
    console.log(`Point de retour avant migration : ${cf("d1", "time-travel", "get-bookmark", id)}`);
  }
  console.log(cf("d1", "migrations", "apply", id));
  /* On ne se fie pas au seul code de sortie : la base dit elle-même ce qui manque. */
  const left = pending(id);
  if (left.length) fail(`${name} : non appliquées : ${left.join(", ")}`);
  console.log(`✓ ${name} : migrations appliquées.`);
}

async function local(seed: boolean) {
  const { d1, dispose } = await openLocalD1({ persist: true });
  try {
    const applied = await applyLocalMigrations(d1);
    console.log(applied.length ? `✓ Base locale : ${applied.join(", ")}` : "✓ Base locale : à jour.");
    if (seed) console.log(`✓ Commerces de démo : ${(await seedDemo(createDb(d1))).join(", ")}`);
  } finally {
    await dispose();
  }
}

const [command = "", target = "local"] = process.argv.slice(2);
const isRemote = (value: string): value is Remote => Object.hasOwn(REMOTE_DATABASES, value);

if (target !== "local" && !isRemote(target)) fail(`Base inconnue : ${target} (local, dev, production)`);
if (command === "migrate") {
  if (isRemote(target)) remoteMigrate(target);
  else await local(false);
} else if (command === "seed") {
  if (target !== "local") fail("Le jeu de démonstration ne s'écrit que dans la base locale.");
  await local(true);
} else if (command === "status" && isRemote(target)) {
  remoteStatus(target);
} else {
  fail("Usage : bun scripts/db.ts <migrate|seed|status> [local|dev|production]");
}
