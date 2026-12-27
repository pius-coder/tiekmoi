import type { Metadata } from "next";
import { SITE_URL } from "@/features/marketing/content";
import { JsonLd, landingJsonLd } from "@/features/marketing/json-ld";
import { Landing } from "@/features/marketing/landing";

const title = "tiekMoi · La page de votre entreprise dans un QR code";
const description =
  "Créez gratuitement la page de votre commerce au Cameroun : WhatsApp, appel, itinéraire, horaires, photos et QR code. Vos clients vous trouvent en un scan, sans site web.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "tiekMoi",
    locale: "fr_CM",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={landingJsonLd()} />
      <Landing />
    </>
  );
}
