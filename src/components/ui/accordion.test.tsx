import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Accordion, AccordionItem } from "./accordion";

describe("Accordion", () => {
  it("garde les réponses dans le DOM pour la recherche (hidden=until-found) et s'ouvre au clic", async () => {
    const user = userEvent.setup();
    render(
      <Accordion>
        <AccordionItem value="q1" question="tiekMoi est-il gratuit ?">
          Oui, le plan gratuit inclut 3 pages.
        </AccordionItem>
        <AccordionItem value="q2" question="Faut-il un site web ?">
          Non, votre page remplace le site vitrine.
        </AccordionItem>
      </Accordion>,
    );

    const trigger = screen.getByRole("button", { name: "tiekMoi est-il gratuit ?" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    const answer = screen.getByText("Oui, le plan gratuit inclut 3 pages.");
    expect(answer.closest("[hidden]")).toHaveAttribute("hidden", "until-found");

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(answer).toBeVisible();

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("se pilote au clavier (Entrée et Espace)", async () => {
    const user = userEvent.setup();
    render(
      <Accordion>
        <AccordionItem value="q1" question="Puis-je imprimer mon QR code ?">
          Oui, en PNG ou en SVG.
        </AccordionItem>
      </Accordion>,
    );

    const trigger = screen.getByRole("button", { name: "Puis-je imprimer mon QR code ?" });
    trigger.focus();
    await user.keyboard("{Enter}");
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    await user.keyboard(" ");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});
