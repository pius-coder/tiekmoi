import type { Metadata } from "next";
import { ErrorScreen } from "@/features/errors/error-screen";

export const metadata: Metadata = { title: "Connexion requise" };

/* 401 : servi par `unauthorized()`, quand la session manque (04-acces.md). */
export default function Unauthorized() {
  return <ErrorScreen state="connexion-requise" brand />;
}
