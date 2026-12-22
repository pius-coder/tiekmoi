import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import PublicBusinessNotFound from "@/app/(public)/b/[slug]/not-found";
import { UIProvider } from "@/components/ui/provider";
import { SITE_URL } from "@/features/marketing/content";
import { PublicPageView } from "./components/public-page-view";
import { DEMO_PUBLIC_PAGES, getPublicPageBySlug } from "./demo-pages";
import { buildPublicPageJsonLd, PublicPageJsonLd } from "./json-ld";
import { buildPublicPageMetadata } from "./metadata";
import type { PublicPage } from "./types";
import {
  buildVCard,
  computeOpenStatus,
  computePageAccentTheme,
  contrastRatio,
  isIndexablePage,
  safeHttpUrl,
  safeMailtoUrl,
  safeMapEmbedUrl,
  safeTelUrl,
  safeWhatsappUrl,
  yangoRideUrl,
} from "./utils";

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  return [parseInt(clean.slice(0, 2), 16), parseInt(clean.slice(2, 4), 16), parseInt(clean.slice(4, 6), 16)];
}

describe("Sécurité des URLs et intégration carte (RG-12)", () => {
  it("rejette javascript:, data: et les schémas dangereux, et normalise http: en https:", () => {
    expect(safeHttpUrl("javascript:alert(1)")).toBe("");
    expect(safeHttpUrl("data:text/html,<script>alert(1)</script>")).toBe("");
    expect(safeHttpUrl("vbscript:msgbox(1)")).toBe("");
    expect(safeHttpUrl("http://exemple.cm/menu")).toBe("https://exemple.cm/menu");
    expect(safeHttpUrl("exemple.cm/tarifs")).toBe("https://exemple.cm/tarifs");
  });

  it("normalise les numéros camerounais (+237) pour WhatsApp et nettoie tel:/mailto:", () => {
    expect(safeWhatsappUrl("699 12 34 56", "Bonjour")).toBe("https://wa.me/237699123456?text=Bonjour");
    expect(safeWhatsappUrl("+237 6 77 45 89 10")).toBe("https://wa.me/237677458910");
    expect(safeTelUrl("+237 6 99-12-34-56")).toBe("tel:+237699123456");
    expect(safeMailtoUrl("contact@tiekmoi.com")).toBe("mailto:contact@tiekmoi.com");
    expect(safeMailtoUrl("pas-un-email")).toBe("");
  });

  it("n'autorise que les hôtes de carte en liste blanche pour l'iframe", () => {
    expect(
      safeMapEmbedUrl({
        address: "",
        city: "",
        mapUrl: "https://evil.example/phishing",
      }),
    ).toBe("");

    expect(
      safeMapEmbedUrl({
        address: "",
        city: "",
        mapUrl: "https://www.google.com/maps/embed?pb=123",
      }),
    ).toBe("https://www.google.com/maps/embed?pb=123");

    expect(
      safeMapEmbedUrl({
        address: "Rue Joss, Akwa",
        city: "Douala",
      }),
    ).toContain("https://www.google.com/maps?q=");
  });
});

describe("Trajet Yango (RG-24)", () => {
  it("ouvre l'application sur la porte du commerce, avec la page de commande en repli", () => {
    const url = new URL(yangoRideUrl({ lat: 4.0496, lon: 9.6971 }));
    expect(url.origin + url.pathname).toBe("https://yango.go.link/route");
    expect(url.searchParams.get("end-lat")).toBe("4.049600");
    expect(url.searchParams.get("end-lon")).toBe("9.697100");
    expect(url.searchParams.get("ref")).toBe("tiekmoi");
    /* Le départ n'est jamais envoyé : Yango lit la position du client dans sa propre application. */
    expect(url.searchParams.has("start-lat")).toBe(false);
    const fallback = new URL(url.searchParams.get("adj_fallback") ?? "");
    expect(fallback.hostname).toBe("yango.com");
    expect(fallback.searchParams.get("gto")).toBe("9.697100,4.049600");
  });

  it("ne produit aucun lien sans position valable", () => {
    expect(yangoRideUrl()).toBe("");
    expect(yangoRideUrl({ lat: Number.NaN, lon: 9 })).toBe("");
    expect(yangoRideUrl({ lat: 120, lon: 9 })).toBe("");
  });
});

describe("Horaires (RG-10) et contraste d'accent WCAG", () => {
  const splitHours = DEMO_PUBLIC_PAGES[1].hours; // Le Ndolé d'Or (mardi : 11:30–15:00 & 18:00–23:00)

  it("gère les journées à 2 plages (pause de midi) et l'approche de la fermeture", () => {
    /* Mardi 22 décembre 2026 à 12:30 UTC+1 (11:30 UTC) */
    const openLunch = computeOpenStatus(splitHours, "Africa/Douala", new Date("2026-12-22T11:30:00Z"));
    expect(openLunch).toEqual({ open: true, tone: "success", label: "Ouvert jusqu'à 15:00" });

    /* Mardi 14:30 UTC+1 (13:30 UTC) -> 30 min avant fermeture */
    const closingSoon = computeOpenStatus(splitHours, "Africa/Douala", new Date("2026-12-22T13:30:00Z"));
    expect(closingSoon).toEqual({ open: true, tone: "warning", label: "Ferme dans 30 min" });

    /* Mardi 16:00 UTC+1 (15:00 UTC) -> pause midi, ouvre à 18:00 */
    const midBreak = computeOpenStatus(splitHours, "Africa/Douala", new Date("2026-12-22T15:00:00Z"));
    expect(midBreak).toEqual({ open: false, tone: "neutral", label: "Ouvre à 18:00" });

    /* Lundi 12:00 UTC+1 (11:00 UTC) -> fermé lundi, ouvre demain à 11:30 */
    const mondayClosed = computeOpenStatus(splitHours, "Africa/Douala", new Date("2026-12-21T11:00:00Z"));
    expect(mondayClosed).toEqual({ open: false, tone: "neutral", label: "Fermé · Ouvre demain à 11:30" });
  });

  it("garantit un contraste AA ≥ 4.5 en clair et en sombre pour n'importe quel accent", () => {
    for (const accent of ["#3047b8", "#eab308", "#059669", "#111827", "#f43f5e", "#b45309"]) {
      const theme = computePageAccentTheme(accent);
      expect(contrastRatio(hexToRgb(theme.accent), hexToRgb(theme.ink))).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(hexToRgb(theme.lightText), [255, 255, 255])).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(hexToRgb(theme.darkText), [21, 24, 34])).toBeGreaterThanOrEqual(4.5);
    }
  });
});

describe("Qualité SEO (RG-19), JSON-LD LocalBusiness et vCard", () => {
  const realPage: PublicPage = {
    ...DEMO_PUBLIC_PAGES[0],
    seoNoindex: false,
  };

  it("applique le seuil d'indexabilité RG-19", () => {
    expect(isIndexablePage(realPage)).toBe(true);
    expect(isIndexablePage({ ...realPage, seoNoindex: true })).toBe(false);
    expect(isIndexablePage({ ...realPage, description: "Trop court" })).toBe(false);
    expect(isIndexablePage({ ...realPage, gallery: [], cover: undefined, logo: undefined })).toBe(false);
  });

  it("génère un JSON-LD LocalBusiness complet et échappe '<'", () => {
    const jsonLd = buildPublicPageJsonLd(realPage);
    expect(jsonLd["@type"]).toBe("Bakery");
    expect(jsonLd.name).toBe("Pâtisserie Saint-Michel");
    expect(jsonLd.url).toBe(`${SITE_URL}/b/patisserie-saint-michel`);
    expect(Array.isArray(jsonLd.openingHoursSpecification)).toBe(true);
    expect((jsonLd.openingHoursSpecification as unknown[]).length).toBe(7);

    const { container } = render(
      <PublicPageJsonLd page={{ ...realPage, name: "Boulangerie </script><script>x</script>" }} />,
    );
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script?.innerHTML).not.toContain("</script>");
    expect(script?.innerHTML).toContain("\\u003c/script>");
  });

  it("génère les métadonnées de /b/[slug] avec canonical et noindex sur les démos", () => {
    const meta = buildPublicPageMetadata(getPublicPageBySlug("patisserie-saint-michel"));
    expect(meta.title).toBe("Pâtisserie Saint-Michel · Boulangerie · Pâtisserie à Douala");
    expect(meta.alternates?.canonical).toBe("/b/patisserie-saint-michel");
    expect(meta.robots).toEqual({ index: false, follow: true });
    expect(meta.openGraph).toMatchObject({ siteName: "tiekMoi", locale: "fr_CM" });

    const indexableMeta = buildPublicPageMetadata(realPage);
    expect(indexableMeta.robots).toEqual({ index: true, follow: true });

    const missingMeta = buildPublicPageMetadata(null);
    expect(missingMeta.title).toBe("Page introuvable");
  });

  it("produit une vCard 3.0 valide", () => {
    const vcard = buildVCard(realPage, `${SITE_URL}/b/${realPage.slug}`);
    expect(vcard).toContain("BEGIN:VCARD");
    expect(vcard).toContain("VERSION:3.0");
    expect(vcard).toContain("ORG:Pâtisserie Saint-Michel");
    expect(vcard).toContain("TEL;TYPE=WORK,VOICE:+237699123456");
    expect(vcard).toContain("END:VCARD");
  });
});

describe("Rendu et interactions de la page publique /b/[slug]", () => {
  it("affiche la fiche, compose une commande, ouvre la visionneuse et la feuille QR code", async () => {
    const user = userEvent.setup();
    const page = getPublicPageBySlug("patisserie-saint-michel");
    expect(page).not.toBeNull();
    if (!page) return;

    const { container } = render(
      <UIProvider>
        <PublicPageView page={page} pageUrl={`${SITE_URL}/b/${page.slug}`} />
      </UIProvider>,
    );

    expect(screen.getByRole("heading", { level: 1, name: "Pâtisserie Saint-Michel" })).toBeInTheDocument();
    const main = container.querySelector<HTMLAnchorElement>("[data-order-main]");
    expect(main?.href).toContain("https://wa.me/237699123456");

    /* Commande composée : le message WhatsApp suit chaque article (RG-22). */
    await user.click(screen.getByRole("button", { name: "Ajouter Croissant au beurre" }));
    await user.click(screen.getByRole("button", { name: "Ajouter Croissant au beurre" }));
    const message = decodeURIComponent(main?.href ?? "");
    expect(message).toContain("2 × Croissant au beurre");
    expect(message.replace(/\s/g, " ")).toContain("Total : 1 000 FCFA");

    /* Mention tiekMoi en rel="nofollow" (10-seo.md §5). */
    const brandingLink = screen.getByRole("link", { name: /Créé avec tiekMoi/ });
    expect(brandingLink).toHaveAttribute("rel", "nofollow");
    expect(brandingLink).toHaveAttribute("href", "/");

    /* Visionneuse plein écran, avec l'auteur de la photo. */
    await user.click(screen.getAllByRole("button", { name: /Agrandir : La fournée/ })[0]);
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toHaveTextContent(`1 sur ${page.gallery.length}`);
    expect(dialog).toHaveTextContent(/Photo : .+CC/);
    await user.click(screen.getByRole("button", { name: "Fermer la photo" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

    await user.click(screen.getByRole("button", { name: "Afficher le QR code" }));
    expect(await screen.findByText("tiekmoi.com/b/patisserie-saint-michel")).toBeVisible();
    await waitFor(() => {
      expect(screen.getByRole("button", { name: "SVG" })).toBeEnabled();
    });
    await user.click(screen.getByRole("button", { name: "Fermer le QR code" }));

    /* Bouton Partager : repli presse-papiers. */
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    Object.defineProperty(navigator, "share", { value: undefined, configurable: true });
    await user.click(screen.getByRole("button", { name: "Partager la page" }));
    expect(writeText).toHaveBeenCalledTimes(1);
  });

  it("affiche la page 404 personnalisée avec la marque tiekMoi", () => {
    render(<PublicBusinessNotFound />);
    expect(screen.getByRole("heading", { level: 1, name: "Page introuvable" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Découvrir tiekMoi" })).toHaveAttribute("href", "/");
  });
});
