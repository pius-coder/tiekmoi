/**
 * Garde-fous d'architecture automatiques (docs/architecture/06-uml.md §3, 09-ci-cd.md §5, AGENTS.md).
 * Lancé par `bun run check:arch` et par la CI sur chaque PR.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const errors: string[] = [];

function checkLockfiles() {
  for (const forbidden of ["package-lock.json", "pnpm-lock.yaml", "yarn.lock"]) {
    if (existsSync(path.join(ROOT, forbidden))) {
      errors.push(`Lockfile interdit (D-013, bun seul) : ${forbidden}`);
    }
  }
}

function checkAgentsSize() {
  const agentsPath = path.join(ROOT, "AGENTS.md");
  if (!existsSync(agentsPath)) return;
  const lineCount = readFileSync(agentsPath, "utf8").split("\n").length;
  if (lineCount > 80) {
    errors.push(`AGENTS.md dépasse 80 lignes (${lineCount} lignes, règle D-002)`);
  }
}

function checkPackageJson() {
  const pkg = JSON.parse(readFileSync(path.join(ROOT, "package.json"), "utf8")) as {
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
  };
  const allDeps = { ...pkg.dependencies, ...pkg.devDependencies };
  const forbiddenPatterns: [RegExp, string][] = [
    [/^@radix-ui\//, "primitive Radix interdite (D-009 : Base UI uniquement)"],
    [/^(vaul|cmdk)$/, "dépend de Radix (D-009 : Base UI uniquement)"],
    [/^(sharp|resvg)$|^@napi-rs\//, "binaire natif Node interdit sur Workers (AGENTS.md)"],
  ];

  for (const [name, version] of Object.entries(allDeps)) {
    for (const [pattern, reason] of forbiddenPatterns) {
      if (pattern.test(name)) errors.push(`Dépendance interdite ${name} : ${reason}`);
    }
    if (version === "latest" || version === "*") {
      errors.push(`Version non épinglée pour ${name} (${version}) — règle 09-ci-cd.md §5`);
    }
  }
}

function walkTsFiles(dir: string, acc: string[] = []): string[] {
  const fullDir = path.join(ROOT, dir);
  if (!existsSync(fullDir)) return acc;
  for (const entry of readdirSync(fullDir)) {
    const full = path.join(fullDir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) walkTsFiles(path.join(dir, entry), acc);
    else if (/\.(ts|tsx|mts|cts)$/.test(entry)) acc.push(path.join(dir, entry).replaceAll("\\", "/"));
  }
  return acc;
}

const IMPORT_RE =
  /(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?\s+from\s+)?["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g;

function resolveImportTarget(fileRel: string, specifier: string): string | null {
  if (specifier.startsWith("@/")) return specifier.slice(2);
  if (specifier.startsWith(".")) {
    return path.posix.normalize(path.posix.join(path.posix.dirname(fileRel), specifier));
  }
  return null;
}

function isClientFile(source: string): boolean {
  const trimmed = source.replace(/^(\s*\/\/[^\n]*\n|\s*\/\*[\s\S]*?\*\/\s*)*/, "");
  return /^["']use client["']/.test(trimmed);
}

function checkImportBoundaries() {
  const files = [
    ...walkTsFiles("app"),
    ...walkTsFiles("components"),
    ...walkTsFiles("features"),
    ...walkTsFiles("lib"),
  ];

  for (const fileRel of files) {
    const source = readFileSync(path.join(ROOT, fileRel), "utf8");
    const client = isClientFile(source);

    for (const match of source.matchAll(IMPORT_RE)) {
      const specifier = match[1] ?? match[2];
      if (!specifier) continue;
      const target = resolveImportTarget(fileRel, specifier);
      if (!target) continue;

      if (
        fileRel.startsWith("components/ui/") &&
        (target.startsWith("lib/dal") ||
          target.startsWith("lib/db") ||
          target.startsWith("lib/auth") ||
          target.startsWith("features/"))
      ) {
        errors.push(
          `${fileRel} importe ${specifier} (interdit : components/ui ne connaît pas le métier ni le serveur)`,
        );
      }

      if ((fileRel.startsWith("app/") || fileRel.startsWith("features/")) && target.startsWith("lib/db")) {
        errors.push(`${fileRel} importe ${specifier} (interdit : passer par lib/dal, voir 06-uml.md §3)`);
      }

      if (client && (target.startsWith("lib/dal") || target.startsWith("lib/db") || target.startsWith("lib/auth"))) {
        errors.push(`${fileRel} ("use client") importe ${specifier} (interdit : module serveur depuis un client)`);
      }
    }
  }
}

function checkTokensIfPresent() {
  const tokensScript = path.join(ROOT, "scripts", "tokens.ts");
  if (!existsSync(tokensScript)) return;
  const result = spawnSync("bun", [tokensScript, "--check"], {
    cwd: ROOT,
    stdio: "inherit",
  });
  if (result.status !== 0) {
    errors.push("Vérification des jetons de couleurs (scripts/tokens.ts --check) en échec");
  }
}

checkLockfiles();
checkAgentsSize();
checkPackageJson();
checkImportBoundaries();
checkTokensIfPresent();

if (errors.length > 0) {
  console.error(`✗ Architecture : ${errors.length} violation(s)\n  - ${errors.join("\n  - ")}`);
  process.exit(1);
}

console.log("✓ Architecture : dépendances, frontières d'imports, AGENTS.md et lockfile conformes");
