"use client";

import * as React from "react";
import { Crash } from "@/features/errors/crash";
import { themeScript } from "@/lib/theme-script";
import "@/styles/globals.css";

/* Dernier filet : le layout racine lui-même a échoué, cette page refait donc tout le document. */
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  /* Rendu par le navigateur, le script ne s'exécute pas : le thème choisi est reposé ici. */
  React.useEffect(() => {
    try {
      const theme = localStorage.getItem("tiekmoi:theme");
      if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
    } catch {
      /* stockage refusé : le thème du système suffit */
    }
  }, []);

  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <title>Service interrompu · tiekMoi</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Crash error={error} brand />
      </body>
    </html>
  );
}
