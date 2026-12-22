import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldLabel, TextArea, TextField } from "./field";
import { Select } from "./popover-menu";

describe("TextField", () => {
  it("est relié à son libellé et à sa description", () => {
    render(
      <Field>
        <FieldLabel>Numéro WhatsApp</FieldLabel>
        <TextField type="tel" leading={<span>+237</span>} />
        <FieldDescription>Les clients vous écrivent directement.</FieldDescription>
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Numéro WhatsApp" });
    expect(input).toHaveAccessibleDescription("Les clients vous écrivent directement.");
    expect(screen.getByText("+237")).toBeInTheDocument();
  });

  it("écrit en 17 px : jamais sous 16 px, sinon Safari iOS zoome", () => {
    render(
      <Field>
        <FieldLabel>Nom</FieldLabel>
        <TextField />
      </Field>,
    );
    expect(screen.getByRole("textbox").className).toContain("text-body");
  });

  it("montre « Effacer » pendant la saisie et vide le champ", async () => {
    const onValueChange = vi.fn();
    render(
      <Field>
        <FieldLabel>Nom</FieldLabel>
        <TextField onValueChange={onValueChange} />
      </Field>,
    );
    const input = screen.getByRole("textbox");
    expect(screen.queryByRole("button", { name: "Effacer" })).not.toBeInTheDocument();
    await userEvent.type(input, "Saint-Michel");
    expect(input).toHaveValue("Saint-Michel");
    await userEvent.click(screen.getByRole("button", { name: "Effacer" }));
    expect(input).toHaveValue("");
    expect(input).toHaveFocus();
  });

  it("en erreur : champ invalide et message relié, avec une icône (pas la couleur seule)", () => {
    render(
      <Field invalid>
        <FieldLabel>Lien de la page</FieldLabel>
        <TextField defaultValue="admin" aria-describedby="slug-error" />
        <FieldError match id="slug-error">
          Ce lien est réservé.
        </FieldError>
      </Field>,
    );
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription(/Ce lien est réservé/);
    expect(screen.getByText("Ce lien est réservé.").parentElement?.querySelector("svg")).not.toBeNull();
  });
});

describe("TextArea", () => {
  it("grandit avec son contenu (field-sizing) entre ses bornes", () => {
    render(
      <Field>
        <FieldLabel>Description</FieldLabel>
        <TextArea minRows={3} maxRows={8} />
      </Field>,
    );
    const area = screen.getByRole("textbox", { name: "Description" });
    expect(area.className).toContain("[field-sizing:content]");
    expect(area.style.minHeight).toBe("calc(3 * 1.47em)");
    expect(area.style.maxHeight).toBe("calc(8 * 1.47em)");
  });
});

describe("Select", () => {
  it("ouvre la liste, choisit une valeur et l'affiche", async () => {
    const onValueChange = vi.fn();
    render(
      <Select
        aria-label="Catégorie"
        defaultValue="boulangerie"
        onValueChange={onValueChange}
        items={[
          { value: "boulangerie", label: "Boulangerie" },
          { value: "restaurant", label: "Restaurant" },
        ]}
      />,
    );
    const trigger = screen.getByRole("combobox", { name: "Catégorie" });
    expect(trigger).toHaveTextContent("Boulangerie");
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("option", { name: "Restaurant" }));
    expect(onValueChange).toHaveBeenCalledWith("restaurant");
    expect(trigger).toHaveTextContent("Restaurant");
  });
});
