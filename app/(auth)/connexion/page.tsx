import { ComingSoonPage } from "@/features/waitlist/coming-soon";
import { contentMetadata } from "@/lib/seo/metadata";

export const metadata = contentMetadata({
  title: "Connexion : bientôt",
  description: "L'espace commerçant tiekMoi ouvre bientôt. Rejoignez la liste d'attente pour être prévenu.",
  path: "/connexion",
  type: "website",
  index: false,
});

/* À remplacer par la connexion Better Auth (docs/tasks, lot 2). */
export default function SignInPage() {
  return (
    <ComingSoonPage
      title="L'espace commerçant arrive."
      lead="La connexion ouvrira en même temps que les inscriptions. Laissez votre email pour être prévenu le jour même."
      source="connexion"
    />
  );
}
