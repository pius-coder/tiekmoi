import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { family } from "@/content";
import { SITE_URL } from "@/features/marketing/content";
import { ArticlePage } from "@/features/seo/article-page";
import { BusinessCardTool, QrCodeTool, WhatsappLinkTool } from "@/features/tools/tools";
import { contentMetadata } from "@/lib/seo/metadata";

const current = family("outils");
const find = (slug: string) => current.articles.find((article) => article.slug === slug);

const tools: Record<string, React.ReactNode> = {
  "carte-de-visite-qr": <BusinessCardTool />,
  "generateur-qr-code": <QrCodeTool />,
  "lien-whatsapp": <WhatsappLinkTool />,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return current.articles.map((article) => ({ outil: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ outil: string }> }): Promise<Metadata> {
  const article = find((await params).outil);
  if (!article) return {};
  return contentMetadata({
    title: article.metaTitle,
    description: article.description,
    path: `/outils/${article.slug}`,
  });
}

export default async function Page({ params }: { params: Promise<{ outil: string }> }) {
  const article = find((await params).outil);
  if (!article) notFound();
  const path = `/outils/${article.slug}`;
  return (
    <ArticlePage
      article={article}
      motif={current.motif}
      crumbs={[
        { name: "Accueil", path: "/" },
        { name: "Outils", path: "/outils" },
        { name: article.title, path },
      ]}
      tool={tools[article.slug]}
      extraGraph={[
        {
          "@type": "WebApplication",
          name: article.title,
          url: `${SITE_URL}${path}`,
          description: article.description,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          inLanguage: "fr-CM",
          offers: { "@type": "Offer", price: "0", priceCurrency: "XAF" },
        },
      ]}
    />
  );
}
