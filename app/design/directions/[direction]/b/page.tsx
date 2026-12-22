import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageV3 } from "@/features/public-page/v3/data";
import { PageV3View } from "@/features/public-page/v3/page-v3";
import { directions } from "../../directions";

export const metadata: Metadata = { title: "Direction, page commerce", robots: { index: false, follow: false } };

export default async function DirectionBusinessPage({ params }: { params: Promise<{ direction: string }> }) {
  const { direction } = await params;
  const entry = directions.find((item) => item.key === direction);
  if (!entry) notFound();
  const page = getPageV3(entry.slug);
  return (
    <main id="haut" className="min-h-dvh">
      <PageV3View page={page} design={entry.key} pageUrl={`https://tiekmoi.com/b/${page.slug}`} />
    </main>
  );
}
