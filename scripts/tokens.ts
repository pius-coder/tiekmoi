/**
 * Génère src/styles/tokens.css depuis src/design/colors.json et vérifie le système de couleurs.
 *
 *   bun run tokens          génère le fichier puis vérifie
 *   bun run tokens --check  vérifie seulement (CI) : échoue si une couleur sort de sRGB,
 *                           si une paire passe sous son seuil WCAG, ou si tokens.css n'est
 *                           plus à jour.
 *
 * Les valeurs sont mesurées, jamais estimées (règle better-colors).
 */
import { readFileSync, writeFileSync } from "node:fs";

type Oklch = [number, number, number];
type Spec = {
  colors: Record<string, { light: Oklch; dark: Oklch }>;
  pairs: { scheme: "light" | "dark"; fg: string; bg: string; min: number }[];
};

const root = new URL("..", import.meta.url);
const spec: Spec = JSON.parse(readFileSync(new URL("src/design/colors.json", root), "utf8"));
const outFile = new URL("src/styles/tokens.css", root);

function toLinearSrgb([L, C, h]: Oklch): [number, number, number] {
  const a = C * Math.cos((h * Math.PI) / 180);
  const b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

const inGamut = (c: Oklch) => toLinearSrgb(c).every((v) => v >= -0.0005 && v <= 1.0005);
const luminance = (c: Oklch) => {
  const [r, g, b] = toLinearSrgb(c).map((v) => Math.min(1, Math.max(0, v)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: Oklch, b: Oklch) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const css = ([L, C, h]: Oklch) => `oklch(${L} ${C} ${h})`;

const errors: string[] = [];
for (const [name, { light, dark }] of Object.entries(spec.colors)) {
  if (!inGamut(light)) errors.push(`${name} (clair) sort de sRGB : ${css(light)}`);
  if (!inGamut(dark)) errors.push(`${name} (sombre) sort de sRGB : ${css(dark)}`);
}
for (const { scheme, fg, bg, min } of spec.pairs) {
  const f = spec.colors[fg]?.[scheme];
  const b = spec.colors[bg]?.[scheme];
  if (!f || !b) {
    errors.push(`paire inconnue : ${fg} sur ${bg}`);
    continue;
  }
  const ratio = contrast(f, b);
  if (ratio < min) errors.push(`${scheme} : ${fg} sur ${bg} = ${ratio.toFixed(2)}:1, minimum ${min}:1`);
}

const names = Object.keys(spec.colors);
const generated = `/* Généré par scripts/tokens.ts depuis src/design/colors.json. Ne pas modifier à la main. */

/* Jetons sémantiques uniquement : la palette par défaut de Tailwind est retirée, pour qu'aucun
   composant n'utilise bg-blue-600 au lieu d'un rôle (règle better-colors). */
@theme {
  --color-*: initial;
  --color-white: oklch(1 0 0);
  --color-black: oklch(0 0 0);
${names.map((n) => `  --color-${n}: light-dark(${css(spec.colors[n].light)}, ${css(spec.colors[n].dark)});`).join("\n")}
}

/* Un seul mécanisme de thème : color-scheme. Le système décide par défaut ;
   data-theme="light" | "dark" sur <html> force un thème. */
:root {
  color-scheme: light dark;
}

:root[data-theme="light"] {
  color-scheme: light;
}

:root[data-theme="dark"] {
  color-scheme: dark;
}

/* Navigateurs sans light-dark() (avant Chrome 123, Safari 17.5) : thème clair. */
@supports not (color: light-dark(#000, #fff)) {
  :root {
${names.map((n) => `    --color-${n}: ${css(spec.colors[n].light)};`).join("\n")}
  }
}
`;

const checkOnly = process.argv.includes("--check");
if (checkOnly) {
  let current = "";
  try {
    current = readFileSync(outFile, "utf8");
  } catch {}
  if (current !== generated) errors.push("src/styles/tokens.css n'est pas à jour : lancez bun run tokens");
} else {
  writeFileSync(outFile, generated);
}

if (errors.length) {
  console.error(`✗ Couleurs : ${errors.length} problème(s)\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log(`✓ Couleurs : ${names.length} jetons dans sRGB, ${spec.pairs.length} paires au-dessus de leur seuil WCAG`);
