import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketingHeader } from "@/components/layout/marketing-shell";
import { LandingComptoir } from "@/features/marketing/v3/landing-comptoir";
import { LandingQuartier } from "@/features/marketing/v3/landing-quartier";
import { LandingRue } from "@/features/marketing/v3/landing-rue";
import { directions } from "../directions";

export const metadata: Metadata = { title: "Direction, page d'accueil", robots: { index: false, follow: false } };

const landings = { rue: LandingRue, comptoir: LandingComptoir, quartier: LandingQuartier } as const;

export default async function DirectionLandingPage({ params }: { params: Promise<{ direction: string }> }) {
  const { direction } = await params;
  const entry = directions.find((item) => item.key === direction);
  if (!entry) notFound();
  const Landing = landings[entry.key];
  return (
    <>
      <div className="absolute inset-x-0 top-0 z-40">
        <MarketingHeader />
      </div>
      <Landing />
    </>
  );
}
