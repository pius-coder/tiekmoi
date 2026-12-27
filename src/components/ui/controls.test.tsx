import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Checkbox } from "./checkbox";
import { Segmented } from "./segmented";
import { Switch } from "./switch";

describe("Switch", () => {
  it("bascule, annonce son état et joue l'haptique « selection »", async () => {
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="Page publiée" onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole("switch", { name: "Page publiée" });
    expect(control).toHaveAttribute("aria-checked", "false");
    await userEvent.click(control);
    expect(control).toHaveAttribute("aria-checked", "true");
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
    expect(navigator.vibrate).toHaveBeenCalledWith(6);
  });

  it("se pilote au clavier", async () => {
    render(<Switch aria-label="Notifications" />);
    const control = screen.getByRole("switch");
    control.focus();
    await userEvent.keyboard(" ");
    expect(control).toHaveAttribute("aria-checked", "true");
  });

  it("désactivé : ne bascule pas", async () => {
    render(<Switch aria-label="Notifications" disabled />);
    const control = screen.getByRole("switch");
    await userEvent.click(control);
    expect(control).toHaveAttribute("aria-checked", "false");
  });
});

describe("Checkbox", () => {
  it("coche, décoche, et expose l'état mixte", async () => {
    const { rerender } = render(<Checkbox aria-label="Livraison" />);
    const box = screen.getByRole("checkbox", { name: "Livraison" });
    await userEvent.click(box);
    expect(box).toHaveAttribute("aria-checked", "true");
    await userEvent.click(box);
    expect(box).toHaveAttribute("aria-checked", "false");
    rerender(<Checkbox aria-label="Livraison" indeterminate />);
    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "mixed");
  });

  it("trace la coche par stroke-dashoffset (pas d'apparition brutale)", () => {
    render(<Checkbox aria-label="Livraison" defaultChecked />);
    const path = screen.getByRole("checkbox").querySelector("path");
    expect(path?.getAttribute("class")).toContain("[stroke-dashoffset:1]");
    expect(path?.getAttribute("class")).toContain("group-data-checked/checkbox:[stroke-dashoffset:0]");
  });
});

describe("Segmented", () => {
  const options = [
    { value: "7", label: "7 jours" },
    { value: "30", label: "30 jours" },
    { value: "90", label: "90 jours" },
  ];

  it("expose une liste d'onglets nommée, avec le segment actif sélectionné", () => {
    render(<Segmented aria-label="Période" options={options} defaultValue="30" />);
    const list = screen.getByRole("tablist", { name: "Période" });
    const tabs = within(list).getAllByRole("tab");
    expect(tabs).toHaveLength(3);
    expect(screen.getByRole("tab", { name: "30 jours" })).toHaveAttribute("aria-selected", "true");
  });

  it("change de segment au clic et prévient avec la valeur", async () => {
    const onValueChange = vi.fn();
    render(<Segmented aria-label="Période" options={options} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("tab", { name: "90 jours" }));
    expect(onValueChange).toHaveBeenCalledWith("90");
    expect(screen.getByRole("tab", { name: "90 jours" })).toHaveAttribute("aria-selected", "true");
    expect(navigator.vibrate).toHaveBeenCalledWith(6);
  });

  it("se parcourt aux flèches du clavier", async () => {
    render(<Segmented aria-label="Période" options={options} />);
    screen.getByRole("tab", { name: "7 jours" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "30 jours" })).toHaveFocus();
  });
});
