import { family } from "@/content";
import { HubPage } from "@/features/seo/hub-page";
import { contentMetadata } from "@/lib/seo/metadata";

const current = family("comparatifs");

export const metadata = contentMetadata({
  title: current.metaTitle,
  description: current.description,
  path: "/comparatifs",
  type: "website",
});

export default function Page() {
  return <HubPage family={current} />;
}
