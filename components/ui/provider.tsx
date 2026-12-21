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

const THEME_EVENT = "tiekmoi:theme";

function subscribeTheme(listener: () => void) {
  window.addEventListener(THEME_EVENT, listener);
  return () => window.removeEventListener(THEME_EVENT, listener);
}

function getThemeSnapshot(): ThemeChoice {
  const stored = document.documentElement.dataset.theme;
  return stored === "light" || stored === "dark" ? stored : "system";
}

function getServerThemeSnapshot(): ThemeChoice {
  return "system";
}

/** Thème : « system » suit l'appareil ; sinon data-theme force le thème. Sans transition parasite. */
export function useTheme() {
  const theme = React.useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);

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
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  return { theme, setTheme };
}
