import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { family } from "@/content";
import { ArticlePage } from "@/features/seo/article-page";
import { contentMetadata } from "@/lib/seo/metadata";

const current = family("secteurs");
const find = (slug: string) => current.articles.find((article) => article.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return current.articles.map((article) => ({ secteur: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ secteur: string }> }): Promise<Metadata> {
  const article = find((await params).secteur);
  if (!article) return {};
  return contentMetadata({
    title: article.metaTitle,
    description: article.description,
    path: `/secteurs/${article.slug}`,
  });
}

export default async function Page({ params }: { params: Promise<{ secteur: string }> }) {
  const article = find((await params).secteur);
  if (!article) notFound();
  return (
    <ArticlePage
      article={article}
      motif={current.motif}
      crumbs={[
        { name: "Accueil", path: "/" },
        { name: current.name, path: "/secteurs" },
        { name: article.title, path: `/secteurs/${article.slug}` },
      ]}
    />
  );
}
