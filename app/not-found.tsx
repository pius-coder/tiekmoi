import type { Metadata } from "next";
import { MarketingFooter, MarketingHeader } from "@/components/layout/marketing-shell";
import { ErrorScreen } from "@/features/errors/error-screen";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <>
      <MarketingHeader />
      <ErrorScreen state="introuvable" />
      <MarketingFooter />
    </>
  );
}
