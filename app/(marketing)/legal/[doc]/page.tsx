import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { legal } from "@/content";
import { ArticlePage } from "@/features/seo/article-page";
import { contentMetadata } from "@/lib/seo/metadata";

const find = (slug: string) => legal.find((article) => article.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return legal.map((article) => ({ doc: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }): Promise<Metadata> {
  const article = find((await params).doc);
  if (!article) return {};
  return contentMetadata({
    title: article.metaTitle,
    description: article.description,
    path: `/legal/${article.slug}`,
    type: "website",
    index: false,
  });
}

export default async function Page({ params }: { params: Promise<{ doc: string }> }) {
  const article = find((await params).doc);
  if (!article) notFound();
  return (
    <ArticlePage
      article={article}
      motif="perles"
      crumbs={[
        { name: "Accueil", path: "/" },
        { name: article.title, path: `/legal/${article.slug}` },
      ]}
    />
  );
}
