import type { Metadata } from "next";
import { directions } from "./directions";

export const metadata: Metadata = { title: "Trois directions", robots: { index: false, follow: false } };

/* Planche interne : les trois directions de la version 3, à comparer avant de construire (D-032). */
export default function DirectionsPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-5 py-16">
      <header className="flex max-w-2xl flex-col gap-3">
        <h1 className="text-[40px] leading-[1.05] font-[570] tracking-[-0.045em]">Trois directions</h1>
        <p className="text-[17px] text-text-secondary text-pretty">
          Chaque direction a sa page d&apos;accueil et sa page commerce. Ouvrez-les sur un téléphone.
        </p>
      </header>
      <ul className="flex flex-col divide-y divide-border-separator border-y border-border-separator">
        {directions.map((item) => (
          <li key={item.key} className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:gap-8">
            <div className="flex flex-1 flex-col gap-1">
              <h2 className="text-[22px] font-[560] tracking-[-0.025em]">{item.name}</h2>
              <p className="text-[15.5px] text-text-secondary text-pretty">{item.idea}</p>
            </div>
            <span className="flex gap-2 text-[15px] font-[540]">
              <a
                href={`/design/directions/${item.key}`}
                className="flex h-11 items-center rounded-full bg-bg-surface px-4 shadow-(--shadow-border) hover:shadow-(--shadow-border-hover)"
              >
                Page d&apos;accueil
              </a>
              <a
                href={`/design/directions/${item.key}/b`}
                className="flex h-11 items-center rounded-full bg-bg-surface px-4 shadow-(--shadow-border) hover:shadow-(--shadow-border-hover)"
              >
                Page commerce
              </a>
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
