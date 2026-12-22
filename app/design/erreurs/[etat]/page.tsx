import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketingFooter, MarketingHeader } from "@/components/layout/marketing-shell";
import { errorKeys, type ErrorKey } from "@/features/errors/content";
import { ErrorScreen } from "@/features/errors/error-screen";

export const metadata: Metadata = {
  title: "Aperçu d'erreur",
  robots: { index: false, follow: false },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return errorKeys.map((etat) => ({ etat }));
}

export default async function ErrorPreview({ params }: { params: Promise<{ etat: string }> }) {
  const { etat } = await params;
  const key = errorKeys.find((candidate): candidate is ErrorKey => candidate === etat);
  if (!key) notFound();
  if (key === "introuvable") {
    return (
      <>
        <MarketingHeader />
        <ErrorScreen state={key} />
        <MarketingFooter />
      </>
    );
  }
  return <ErrorScreen state={key} brand reference={key.includes("panne") ? "exemple-4f2a91" : undefined} />;
}
