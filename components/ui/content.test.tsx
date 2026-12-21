import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { NavBar, PhoneFrame, TabBar } from "./chrome";
import { Avatar, Badge, Progress, StorageMeter } from "./display";
import { ListIcon, ListItem, ListSection } from "./list";
import {
  NdopArrow,
  NdopEncircle,
  NdopJunction,
  NdopStamp,
  NdopTexture,
  NdopUnderline,
  cornerMotifs,
  ndopMotifs,
} from "./ndop";
import { Chip, SectionHeading, Shell, ShellCell } from "./shell";

describe("ListSection et ListItem", () => {
  it("donne un nom au groupe et rend une ligne cliquable comme un vrai bouton", async () => {
    const onClick = vi.fn();
    render(
      <ListSection header="Page" footer="Visible par tous.">
        <ListItem
          leading={<ListIcon tone="accent" />}
          title="Lien de la page"
          render={<button type="button" />}
          onClick={onClick}
        />
        <ListItem title="QR code" detail="3 liens" chevron />
      </ListSection>,
    );
    expect(screen.getByRole("region", { name: "Page" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Lien de la page/ }));
    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.getByText("3 liens").className).toContain("tabular");
    expect(screen.getByText("Visible par tous.")).toBeInTheDocument();
  });

  it("aligne le séparateur sur le texte quand la ligne a une icône", () => {
    render(
      <ListSection>
        <ListItem leading={<ListIcon />} title="Catégorie" />
      </ListSection>,
    );
    const row = screen.getByText("Catégorie").closest("div");
    expect(row?.className).toContain("has-[[data-slot=list-icon]]:[--sep-start:3.625rem]");
  });
});

describe("Coque et cellules", () => {
  it("donne à la coque le rayon des cellules plus 4 px", () => {
    render(
      <Shell radius={14} data-testid="shell">
        <ShellCell>cellule</ShellCell>
      </Shell>,
    );
    const shell = screen.getByTestId("shell");
    expect(shell.style.getPropertyValue("--shell-r")).toBe("14px");
    expect(shell.className).toContain("rounded-[calc(var(--shell-r)+4px)]");
    expect(shell.className).toContain("p-1");
    expect(screen.getByText("cellule").className).toContain("rounded-(--shell-r)");
  });

  it("puce à double anneau et intertitre à filet", () => {
    render(
      <>
        <Chip>En ligne</Chip>
        <SectionHeading>Fundamentals</SectionHeading>
      </>,
    );
    expect(screen.getByText("En ligne").parentElement?.className).toContain("p-1");
    expect(screen.getByRole("heading", { name: "Fundamentals", level: 2 })).toBeInTheDocument();
  });
});

describe("Affichage", () => {
  it("badge, avatar à initiales et progression mesurable", () => {
    render(
      <>
        <Badge tone="success">En ligne</Badge>
        <Avatar name="Aïcha Mbarga" />
        <Progress value={36} label="Envoi de l'image" />
        <StorageMeter
          label="Stockage utilisé"
          max={250}
          segments={[{ label: "Galerie · 96 Mo", value: 96, tone: "accent" }]}
        />
      </>,
    );
    expect(screen.getByText("En ligne")).toBeInTheDocument();
    expect(screen.getByText("AM")).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: "Envoi de l'image" })).toHaveAttribute("aria-valuenow", "36");
    expect(screen.getByRole("meter", { name: "Stockage utilisé" })).toHaveAttribute("aria-valuenow", "96");
  });
});

describe("Chrome iPhone", () => {
  it("barre d'onglets : l'onglet actif est annoncé et la pastille glisse vers lui", async () => {
    const onValueChange = vi.fn();
    const tabs = [
      { value: "home", label: "Accueil", icon: <svg />, activeIcon: <svg /> },
      { value: "stats", label: "Stats", icon: <svg />, activeIcon: <svg /> },
    ];
    const { rerender } = render(
      <TabBar aria-label="Navigation" tabs={tabs} value="home" onValueChange={onValueChange} />,
    );
    expect(screen.getByRole("button", { name: "Accueil" })).toHaveAttribute("aria-current", "page");
    await userEvent.click(screen.getByRole("button", { name: "Stats" }));
    expect(onValueChange).toHaveBeenCalledWith("stats");
    expect(navigator.vibrate).toHaveBeenCalledWith(6);
    rerender(<TabBar aria-label="Navigation" tabs={tabs} value="stats" onValueChange={onValueChange} />);
    expect(screen.getByRole("navigation", { name: "Navigation" }).style.getPropertyValue("--tab-index")).toBe("1");
  });

  it("barre de navigation à grand titre et cadre iPhone", () => {
    render(
      <PhoneFrame>
        <NavBar title="Vos pages" />
      </PhoneFrame>,
    );
    expect(screen.getByRole("heading", { name: "Vos pages", level: 1 })).toBeInTheDocument();
  });

  it("cadre iPhone à l'échelle : île remplaçable, barre d'état colorable, boutons latéraux", () => {
    const { container, rerender } = render(
      <PhoneFrame statusBarClassName="text-white" time="10:42">
        <p>Écran</p>
      </PhoneFrame>,
    );
    const frame = container.querySelector("[data-slot='phone-frame']");
    expect(frame).not.toBeNull();
    expect(frame?.className).toContain("[container-type:inline-size]");
    expect(screen.getByText("10:42").parentElement?.className).toContain("text-white");
    /* Cinq boutons : action, volume +, volume −, latéral, commande d'appareil photo. */
    expect(frame?.querySelectorAll(":scope > span[aria-hidden='true']")).toHaveLength(5);
    expect(frame?.querySelector(".bg-black.rounded-full")).not.toBeNull();

    rerender(
      <PhoneFrame island={<span data-testid="ile">Notification</span>}>
        <p>Écran</p>
      </PhoneFrame>,
    );
    expect(screen.getByTestId("ile")).toBeInTheDocument();
    expect(container.querySelector(".bg-black.rounded-full")).toBeNull();
  });
});

describe("Touches Ndop", () => {
  it("relève neuf motifs nommés", () => {
    expect(Object.keys(ndopMotifs)).toEqual([
      "roue",
      "croix",
      "losange",
      "marches",
      "spirale",
      "dents",
      "perles",
      "points",
      "etoile",
    ]);
  });

  it("coin de texture : quelques motifs seulement, serrés près du coin, rares vers l'intérieur", () => {
    const motifs = cornerMotifs(7);
    expect(motifs.length).toBeLessThanOrEqual(6);
    const distances = motifs.map((m) => Math.hypot(m.x, m.y));
    expect(Math.min(...distances)).toBeLessThan(90);
    expect(distances[0]).toBeLessThan(distances[distances.length - 1]);
    expect(cornerMotifs(7)).toEqual(cornerMotifs(7));
    expect(cornerMotifs(7)).not.toEqual(cornerMotifs(8));
  });

  it("coin de texture : décor seul, mat, effacé vers l'intérieur, au bon coin", () => {
    const { container } = render(<NdopTexture corner="bottom-left" />);
    const patch = container.querySelector('[data-slot="ndop-texture"]') as HTMLElement;
    expect(patch).toHaveAttribute("aria-hidden", "true");
    expect(patch.className).toContain("pointer-events-none");
    expect(patch.className).toContain("bottom-0 left-0");
    expect(patch.className).toContain("mask-image:radial-gradient");
    expect(patch.className).not.toMatch(/backdrop|blur/);
    expect(container.querySelector("feTurbulence")).not.toBeNull();
  });

  it("rendu identique au serveur : pas d'écart d'hydratation", () => {
    expect(renderToString(<NdopTexture seed={3} />)).toBe(renderToString(<NdopTexture seed={3} />));
  });

  it("marques cousues : trait en pointillé, cachées aux lecteurs d'écran, le texte reste lisible", () => {
    const { container } = render(
      <p>
        Ouvert jusqu'à <NdopEncircle>19 h 30</NdopEncircle>, la page de votre <NdopUnderline>entreprise</NdopUnderline>
        <NdopArrow />
        <NdopStamp />
        <NdopJunction />
      </p>,
    );
    expect(screen.getByText("19 h 30")).toBeVisible();
    expect(screen.getByText("entreprise")).toBeVisible();
    for (const slot of ["ndop-encircle", "ndop-underline", "ndop-arrow", "ndop-junction"]) {
      const el = container.querySelector(`[data-slot="${slot}"]`);
      expect(el, slot).toHaveAttribute("aria-hidden", "true");
    }
    expect(container.querySelector('[data-slot="ndop-arrow"] path')).toHaveAttribute("stroke-dasharray", "5.5 3.2");
  });
});
