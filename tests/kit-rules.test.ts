import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/* Règles du kit vérifiées sur le code source, pour qu'aucun composant ne les casse plus tard. */

const root = join(import.meta.dirname, "..");
const files = [
  "components/ui",
  "components/layout",
  "features/marketing",
  "features/public-page",
  "features/public-page/components",
  "app/design",
  "app/(marketing)",
  "app/(public)/b/[slug]",
].flatMap((dir) =>
  readdirSync(join(root, dir))
    .filter((f) => f.endsWith(".tsx") && !f.endsWith(".test.tsx"))
    .map((f) => ({ path: `${dir}/${f}`, source: readFileSync(join(root, dir, f), "utf8") })),
);
const classStrings = files.flatMap(({ path, source }) =>
  [...source.matchAll(/"([^"\n]*)"/g)].map((m) => ({ path, value: m[1] })),
);

describe("Règles du kit", () => {
  it("aucune capsule (rounded-full) ne porte corner-shape : Chrome en ferait un rectangle arrondi", () => {
    const offenders = classStrings.filter((c) => /\brounded-full\b/.test(c.value) && /\bsquircle\b/.test(c.value));
    expect(offenders).toEqual([]);
  });

  it("aucune transition sur « all » (better-motion : nommer les propriétés)", () => {
    const offenders = classStrings.filter((c) => /\btransition-all\b/.test(c.value));
    expect(offenders).toEqual([]);
  });

  it("aucune couleur brute de Tailwind dans les composants : seulement les rôles mesurés", () => {
    const raw =
      /\b(bg|text|border|ring|fill|stroke)-(red|blue|green|gray|slate|zinc|neutral|indigo|sky|yellow|amber)-\d{2,3}\b/;
    const offenders = classStrings.filter((c) => raw.test(c.value));
    expect(offenders).toEqual([]);
  });

  it("aucun Liquid Glass : pas de réfraction (feDisplacementMap) hors des bords de réserve Ndop", () => {
    const offenders = files.filter(
      ({ path, source }) => source.includes("feDisplacementMap") && !path.endsWith("ndop.tsx"),
    );
    expect(offenders.map((f) => f.path)).toEqual([]);
  });

  it("aucun composant Radix : Base UI seulement (décision D-009)", () => {
    const offenders = files.filter(({ source }) => /from "@radix-ui|from "vaul"|from "cmdk"/.test(source));
    expect(offenders.map((f) => f.path)).toEqual([]);
  });
});
