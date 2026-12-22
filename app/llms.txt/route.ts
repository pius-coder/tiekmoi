import { families } from "@/content";
import { SITE_URL } from "@/features/marketing/content";

/* Résumé du site pour les moteurs de réponse (10-seo §4), tiré des mêmes contenus que les pages. */
export function GET() {
  const lines = [
    "# tiekMoi",
    "",
    "> La page d'un commerce dans un QR code, pour le Cameroun : photos, horaires avec statut ouvert, WhatsApp, appel et itinéraire. Service en préparation : les inscriptions passent par une liste d'attente. Plan gratuit annoncé : 3 pages, 250 Mo de photos, 25 liens courts et QR codes, 90 jours de statistiques.",
    "",
    `- [Accueil](${SITE_URL}/)`,
    `- [Tarifs](${SITE_URL}/tarifs)`,
    ...families.flatMap((family) => [
      "",
      `## ${family.name}`,
      "",
      ...family.articles.map(
        (article) => `- [${article.title}](${SITE_URL}/${family.key}/${article.slug}): ${article.description}`,
      ),
    ]),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
