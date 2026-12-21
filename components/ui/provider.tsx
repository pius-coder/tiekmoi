"use client";

import * as React from "react";
import { IslandProvider } from "./island";
import { SheetStage } from "./sheet";

/** Fournisseurs du UI Kit, une fois à la racine : notifications « île » et pile de feuilles. */
export function UIProvider({ children }: { children: React.ReactNode }) {
  return (
    <IslandProvider>
      <SheetStage>{children}</SheetStage>
    </IslandProvider>
  );
}

export type ThemeChoice = "system" | "light" | "dark";

/** Thème : « system » suit l'appareil ; sinon data-theme force le thème. Sans transition parasite. */
export function useTheme() {
  const [theme, setThemeState] = React.useState<ThemeChoice>("system");

  React.useEffect(() => {
    const stored = document.documentElement.dataset.theme;
    if (stored === "light" || stored === "dark") setThemeState(stored);
  }, []);

  const setTheme = React.useCallback((next: ThemeChoice) => {
    const root = document.documentElement;
    root.classList.add("theme-switching");
    if (next === "system") delete root.dataset.theme;
    else root.dataset.theme = next;
    try {
      if (next === "system") localStorage.removeItem("tiekmoi:theme");
      else localStorage.setItem("tiekmoi:theme", next);
    } catch {}
    void root.offsetHeight;
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
    setThemeState(next);
  }, []);

  return { theme, setTheme };
}
