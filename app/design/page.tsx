import type { Metadata } from "next";
import { DesignBoard } from "./board";

export const metadata: Metadata = {
  title: "UI Kit",
  description: "Le catalogue des composants tiekmoi, direction Ndop.",
  robots: { index: false, follow: false },
};

/* Catalogue interne : chaque composant dans chacun de ses états, en clair et en sombre.
   À déplacer sous /admin/kit (opérateurs) quand l'authentification existera. */
export default function DesignPage() {
  return <DesignBoard />;
}
