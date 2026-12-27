import type { Metadata } from "next";
import { ErrorScreen } from "@/features/errors/error-screen";

export const metadata: Metadata = { title: "Page introuvable" };

export default function PublicBusinessNotFound() {
  return <ErrorScreen state="commerce-introuvable" />;
}
