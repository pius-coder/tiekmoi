import type { Metadata } from "next";
import { ErrorScreen } from "@/features/errors/error-screen";

export const metadata: Metadata = { title: "Accès refusé" };

/* 403 : servi par `forbidden()`, quand le rôle ne suffit pas (04-acces.md, R-ACC-2). */
export default function Forbidden() {
  return <ErrorScreen state="acces-refuse" brand />;
}
