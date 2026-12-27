import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { family } from "@/content";
import { ArticlePage } from "@/features/seo/article-page";
import { contentMetadata } from "@/lib/seo/metadata";

const current = family("comparatifs");
const find = (slug: string) => current.articles.find((article) => article.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return current.articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = find((await params).slug);
  if (!article) return {};
  return contentMetadata({
    title: article.metaTitle,
    description: article.description,
    path: `/comparatifs/${article.slug}`,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const article = find((await params).slug);
  if (!article) notFound();
  return (
    <ArticlePage
      article={article}
      motif={current.motif}
      crumbs={[
        { name: "Accueil", path: "/" },
        { name: current.name, path: "/comparatifs" },
        { name: article.title, path: `/comparatifs/${article.slug}` },
      ]}
    />
  );
}
