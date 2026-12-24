import page from "@/features/yamodrive/page.html?raw";

/*
 * /b/yamodrive : proposition non officielle pour Yamoo Drive (D-045). Une page entière, avec son propre
 * style et son propre code (`public/demo/yamodrive/`), donc hors du layout de tiekMoi. Ce segment fixe
 * passe avant `/b/[slug]`. Jamais indexée : ce n'est pas le site officiel de l'agence.
 */
export function GET() {
  return new Response(page, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
      "x-robots-tag": "noindex, nofollow",
    },
  });
}
