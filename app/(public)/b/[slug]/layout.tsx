import { notFound } from "next/navigation";
import { getPublicPageBySlug } from "@/features/public-page/demo-pages";

/*
 * L'existence du commerce se vérifie ici, au-dessus de `loading.tsx` : une fois l'écran de
 * chargement envoyé, la réponse est déjà partie en 200 et ne peut plus devenir une 404 (D-043).
 */
export default async function PublicBusinessLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  if (!getPublicPageBySlug(slug)) notFound();
  return children;
}
