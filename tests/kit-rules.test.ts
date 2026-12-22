import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/* Règles du kit vérifiées sur le code source, pour qu'aucun composant ne les casse plus tard. */

const root = join(import.meta.dirname, "..");
/* Tout le JSX du projet : un nouveau dossier est couvert sans rien ajouter ici. */
const files = ["src", "app"].flatMap((dir) =>
  readdirSync(join(root, dir), { recursive: true, encoding: "utf8" })
    .map((f) => `${dir}/${f.replaceAll("\\", "/")}`)
    .filter((path) => path.endsWith(".tsx") && !path.endsWith(".test.tsx"))
    .map((path) => ({ path, source: readFileSync(join(root, path), "utf8") })),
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

  it("aucune couleur OKLCH écrite dans une classe, hors ombres et reflets en noir ou blanc (D-038)", () => {
    const offenders = classStrings.filter((c) =>
      [
        ...c.value.matchAll(
          /(?:^|\s|:)(?:bg|text|border|fill|stroke|from|to|via)-\[(?:light-dark\()?oklch\(([^)]*)\)/g,
        ),
      ].some((m) => !/^[01](?:_|\s)0(?:_|\s)0/.test(m[1])),
    );
    expect(offenders.filter((c) => !c.path.endsWith("chrome.tsx"))).toEqual([]);
  });

  it("les touches Ndop ne prennent pas la couleur de l'action (D-038)", () => {
    const offenders = files.filter(({ source }) =>
      /<Ndop(?:Texture|MotifGlyph|Stamp|Arrow|Encircle|Underline|Junction)[^>]*(?:tone="accent"|accent-(?:text|solid))/.test(
        source,
      ),
    );
    expect(offenders.map((f) => f.path).filter((path) => !path.startsWith("src/features/design/"))).toEqual([]);
  });

  it("aucun emoji ni pictogramme de texte : des icônes ou le vrai logo (D-042)", () => {
    const pictographs = /[\u2600-\u27bf\u2b00-\u2bff\u{1f000}-\u{1faff}]/u;
    expect(files.filter(({ source }) => pictographs.test(source)).map((f) => f.path)).toEqual([]);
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
