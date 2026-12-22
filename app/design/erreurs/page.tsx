import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import type { Metadata } from "next";
import { errorKeys, errorStates } from "@/features/errors/content";

export const metadata: Metadata = {
  title: "Pages d'erreur",
  robots: { index: false, follow: false },
};

/* Une panne ne se visite pas : ce catalogue interne montre chaque page d'erreur en grandeur réelle. */
export default function ErrorCatalogue() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-title-1">Pages d&apos;erreur</h1>
        <p className="text-callout text-text-secondary text-pretty">
          Chaque ligne ouvre la page telle que le visiteur la verra. « Prête » : dessinée, mais rien ne peut encore la
          déclencher.
        </p>
      </div>
      <ul className="flex flex-col overflow-hidden rounded-[20px] bg-bg-surface shadow-(--shadow-border)">
        {errorKeys.map((key) => {
          const state = errorStates[key];
          return (
            <li key={key} className="border-b border-border-separator last:border-b-0">
              <a
                href={`/design/erreurs/${key}`}
                className="flex min-h-16 items-center gap-4 px-4 py-3 transition-colors duration-150 hover:bg-bg-fill"
              >
                <span className="w-10 shrink-0 font-mono text-subhead text-text-secondary">{state.code ?? "—"}</span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-callout font-medium">{state.title}</span>
                  <span className="text-footnote text-text-secondary">{state.where}</span>
                </span>
                <span className="shrink-0 text-footnote text-text-tertiary">{state.live ? "En place" : "Prête"}</span>
                <AltArrowRightIcon className="size-4 shrink-0 text-text-tertiary" />
              </a>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
