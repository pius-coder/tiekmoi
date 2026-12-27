import { family } from "@/content";
import { HubPage } from "@/features/seo/hub-page";
import { contentMetadata } from "@/lib/seo/metadata";

const current = family("secteurs");

export const metadata = contentMetadata({
  title: current.metaTitle,
  description: current.description,
  path: "/secteurs",
  type: "website",
});

export default function Page() {
  return <HubPage family={current} />;
}
