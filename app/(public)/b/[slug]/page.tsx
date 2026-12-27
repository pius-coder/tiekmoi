import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/features/marketing/content";
import { PublicPageView } from "@/features/public-page/components/public-page-view";
import { getPublicPageBySlug } from "@/features/public-page/demo-pages";
import { PublicPageJsonLd } from "@/features/public-page/json-ld";
import { buildPublicPageMetadata } from "@/features/public-page/metadata";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return buildPublicPageMetadata(getPublicPageBySlug(slug));
}

export default async function PublicBusinessPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getPublicPageBySlug(slug);
  if (!page) notFound();

  const pageUrl = `${SITE_URL}/b/${page.slug}`;

  return (
    <>
      <PublicPageJsonLd page={page} />
      <main id="haut" className="min-h-dvh">
        <PublicPageView page={page} pageUrl={pageUrl} />
      </main>
    </>
  );
}
