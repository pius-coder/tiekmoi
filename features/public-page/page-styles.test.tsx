import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { UIProvider } from "@/components/ui/provider";
import { SITE_URL } from "@/features/marketing/content";
import { PublicPageView } from "./components/public-page-view";
import { DEMO_PUBLIC_PAGES, getPublicPageBySlug } from "./demo-pages";
import { buildPageModel, PAGE_STYLES } from "./model";
import type { PublicPage } from "./types";

/* Les trois styles de page (D-033) : un par page de démonstration, mêmes liens, mêmes règles. */

function renderPage(page: PublicPage) {
  return render(
    <UIProvider>
      <PublicPageView page={page} pageUrl={`${SITE_URL}/b/${page.slug}`} />
    </UIProvider>,
  );
}

const demo = (slug: string) => {
  const page = getPublicPageBySlug(slug);
  if (!page) throw new Error(`page de démonstration absente : ${slug}`);
  return page;
};

describe("Styles de page publique", () => {
  it("donne à chaque page de démonstration un style différent", () => {
    expect(DEMO_PUBLIC_PAGES.map((page) => page.style)).toEqual(["profil", "vitrine", "carte"]);
    expect(new Set(DEMO_PUBLIC_PAGES.map((page) => page.style)).size).toBe(PAGE_STYLES.length);
    expect(buildPageModel({ ...demo("patisserie-saint-michel"), style: undefined }).style).toBe("profil");
  });

  it("Profil : grand nom, trois faits tirés des données, WhatsApp plein, raccourcis vers les blocs", () => {
    const page = demo("patisserie-saint-michel");
    const { container } = renderPage(page);
    expect(container.querySelector("main")).toHaveAttribute("data-style", "profil");
    expect(screen.getByRole("heading", { level: 1, name: page.name })).toBeInTheDocument();
    expect(screen.getByText("7j/7")).toBeInTheDocument();
    expect(screen.getByText(String(page.gallery.length))).toBeInTheDocument();

    const actions = screen.getByRole("navigation", { name: "Actions rapides" });
    expect(within(actions).getByRole("link", { name: /WhatsApp/ })).toHaveAttribute(
      "href",
      expect.stringMatching(/^https:\/\/wa\.me\/237699123456/),
    );
    expect(within(actions).getByRole("link", { name: "Appeler" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^tel:/),
    );
    expect(within(actions).getByRole("link", { name: "Itinéraire" })).toHaveAttribute("target", "_blank");

    /* Chaque raccourci pointe vers une ancre qui existe dans la page. */
    const shortcuts = within(screen.getByRole("navigation", { name: "Raccourcis" })).getAllByRole("link");
    expect(shortcuts.length).toBeGreaterThanOrEqual(4);
    for (const link of shortcuts) {
      const target = link.getAttribute("href")?.slice(1) ?? "";
      expect(container.querySelector(`[id="${target}"]`), `#${target}`).not.toBeNull();
    }
    /* Grille bord à bord, une seule galerie. */
    expect(container.querySelectorAll("#photos")).toHaveLength(1);
    expect(container.querySelector("#photos .grid-cols-3.gap-px")).not.toBeNull();
  });

  it("Vitrine : nom sur la photo, mosaïque, et WhatsApp collé en bas dans le dock", () => {
    const page = demo("le-ndole-d-or");
    const { container } = renderPage(page);
    expect(container.querySelector("main")).toHaveAttribute("data-style", "vitrine");
    expect(container.querySelector("#photos .columns-2")).not.toBeNull();

    const dock = screen.getByRole("navigation", { name: "Actions de la page" });
    expect(within(dock).getByRole("link", { name: "WhatsApp" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^https:\/\/wa\.me\//),
    );
    /* Les trois autres actions restent nommées pour les lecteurs d'écran. */
    expect(within(dock).getByRole("button", { name: /Ajouter au contact/ })).toBeInTheDocument();
    expect(within(dock).getByRole("button", { name: "Afficher le QR code" })).toBeInTheDocument();
    expect(within(dock).getByRole("button", { name: /Partager/ })).toBeInTheDocument();
  });

  it("Carte : identité au centre, quatre actions rondes, onglets vers les blocs, sans photo", () => {
    const page = demo("atelier-coiffure-bastos");
    const { container } = renderPage(page);
    expect(container.querySelector("main")).toHaveAttribute("data-style", "carte");
    const actions = within(screen.getByRole("navigation", { name: "Actions rapides" })).getAllByRole("link");
    expect(actions.map((link) => link.textContent)).toEqual(["WhatsApp", "Appeler", "Itinéraire", "Email"]);
    expect(actions[3]).toHaveAttribute("href", "mailto:bonjour@atelier-bastos.cm");

    const tabs = within(screen.getByRole("navigation", { name: "Sections" })).getAllByRole("link");
    expect(tabs.map((tab) => tab.textContent)).toEqual(["Horaires", "Infos"]);
    expect(container.querySelector("#horaires")).not.toBeNull();
    expect(container.querySelector("#photos")).toBeNull();
    /* Le dock garde son action principale « Partager » (pas d'action collée hors Vitrine). */
    const dock = screen.getByRole("navigation", { name: "Actions de la page" });
    expect(within(dock).queryByRole("link", { name: "WhatsApp" })).toBeNull();
  });

  it("garde un seul H1 et aucun identifiant de section en double dans chaque style", () => {
    for (const page of DEMO_PUBLIC_PAGES) {
      const { container, unmount } = renderPage(page);
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      const ids = [...container.querySelectorAll("main [id]")].map((node) => node.id);
      expect(new Set(ids).size, page.slug).toBe(ids.length);
      unmount();
    }
  });
});
