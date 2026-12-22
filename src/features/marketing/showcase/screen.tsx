import { SITE_URL } from "@/features/marketing/content";
import { PublicPageView } from "@/features/public-page/components/public-page-view";
import { showcasePages } from "./pages";

/** L'écran d'un téléphone : la vraie page commerce, par numéro de diapositive. */
export default function ShowcaseScreen({ index }: { index: number }) {
  const { page } = showcasePages[index];
  return <PublicPageView page={page} pageUrl={`${SITE_URL}/b/${page.slug}`} embedded />;
}
