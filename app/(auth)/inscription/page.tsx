import { ComingSoonPage } from "@/features/waitlist/coming-soon";
import { contentMetadata } from "@/lib/seo/metadata";

export const metadata = contentMetadata({
  title: "Créer ma page : liste d'attente",
  description:
    "tiekMoi ouvre bientôt. Laissez votre email pour créer la page de votre commerce parmi les premiers, gratuitement.",
  path: "/inscription",
  type: "website",
  index: false,
});

/* À remplacer par l'inscription Better Auth (docs/tasks, lot 2). */
export default function SignUpPage() {
  return (
    <ComingSoonPage
      title="Votre page, dès l'ouverture."
      lead="Les inscriptions ne sont pas encore ouvertes. Laissez votre email : vous serez parmi les premiers à créer la page de votre commerce, gratuitement."
      source="inscription"
    />
  );
}
