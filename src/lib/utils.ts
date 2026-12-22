import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/* tailwind-merge doit connaître les rôles typographiques du thème, sinon
   `text-body` et `text-text-primary` se remplacent l'un l'autre. */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display",
            "large-title",
            "title-1",
            "title-2",
            "title-3",
            "headline",
            "body",
            "callout",
            "subhead",
            "footnote",
            "caption",
          ],
        },
      ],
      shadow: [{ shadow: ["border", "raised"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 2900 → « 2 900 » : espace insécable pleine, l'espace fine disparaît en chiffres tabulaires. */
export function formatCount(value: number) {
  return value.toLocaleString("fr-FR").replace(/[\u202f\s]/g, "\u00a0");
}
