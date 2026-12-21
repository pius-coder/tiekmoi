import { ChatRoundDotsIcon } from "@solar-icons/react/bold/chat-round-dots";
import { PhoneIcon } from "@solar-icons/react/bold/phone";
import { RouteIcon } from "@solar-icons/react/bold/route";
import { cn } from "@/lib/utils";
import { QrGlyph } from "./qr";

/*
 * Les trois étapes, chacune sa petite scène : le formulaire qui se remplit, la vitrine
 * avec son QR collé, puis les notifications qui arrivent. Mêmes règles que les
 * illustrations des fonctionnalités (.iv-*, dans un <InView>).
 */

const fields = [
  { label: "Nom", value: "Pâtisserie Saint-Michel", steps: 23 },
  { label: "WhatsApp", value: "+237 6 •• •• •• ••", steps: 18 },
  { label: "Quartier", value: "Akwa, Douala", steps: 12 },
];

export function FormArt() {
  return (
    <div className="flex flex-col gap-2 rounded-[22px] bg-bg-page p-3 shadow-(--shadow-border)">
      {fields.map((field, index) => (
        <div
          key={field.label}
          className="flex flex-col gap-0.5 rounded-[14px] bg-bg-surface px-3 py-2 shadow-(--shadow-border)"
        >
          <span className="text-caption text-text-tertiary">{field.label}</span>
          <span className="flex items-center text-subhead font-medium">
            <span
              className="iv-type whitespace-nowrap"
              style={
                {
                  "--type-steps": field.steps,
                  "--type-duration": `${field.steps * 55}ms`,
                  animationDelay: `${300 + index * 1000}ms`,
                } as React.CSSProperties
              }
            >
              {field.value}
            </span>
            {index === fields.length - 1 ? (
              <span className="ms-0.5 h-4 w-[1.5px] animate-blink bg-accent-solid iv-loop" />
            ) : null}
          </span>
        </div>
      ))}
      <div className="flex items-center justify-between rounded-[14px] bg-bg-surface px-3 py-2.5 shadow-(--shadow-border)">
        <span className="text-subhead font-medium">Ouvert le dimanche</span>
        <span className="relative h-6 w-11 rounded-full bg-bg-fill-strong">
          <span
            className="iv-pop absolute inset-0 rounded-full bg-success-solid"
            style={{ animationDelay: "3400ms" }}
          />
          <span
            className="iv-switch absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow-raised"
            style={{ animationDelay: "3400ms" }}
          />
        </span>
      </div>
    </div>
  );
}

/* ---- La vitrine ---------------------------------------------------------------------- */

export function StorefrontArt() {
  const teeth = Array.from({ length: 9 }, (_, index) => index);
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-[19rem]">
      <svg viewBox="0 0 250 200" className="absolute inset-0 size-full" aria-hidden="true">
        <rect
          x="18"
          y="38"
          width="214"
          height="152"
          rx="10"
          fill="var(--color-bg-surface)"
          stroke="var(--color-border-default)"
        />
        <rect x="18" y="20" width="214" height="30" rx="8" fill="var(--color-accent-solid)" />
        <text
          x="125"
          y="40"
          textAnchor="middle"
          className="fill-text-on-accent text-[11px] font-semibold tracking-[0.22em]"
        >
          PÂTISSERIE
        </text>
        {/* Auvent en dents de crocodile, le motif Ndop « dents ». */}
        {teeth.map((index) => (
          <path
            key={index}
            d={`M${18 + index * 23.8} 50h23.8l-11.9 15z`}
            fill={index % 2 === 0 ? "var(--color-gold-solid)" : "var(--color-accent-solid)"}
          />
        ))}
        <rect x="34" y="78" width="104" height="96" rx="6" fill="var(--color-accent-subtle)" />
        <path d="M44 150c14-10 26-10 40 0s26 10 44 0" fill="none" stroke="var(--color-accent-border)" strokeWidth="2" />
        <circle cx="64" cy="118" r="10" fill="var(--color-accent-border)" opacity="0.6" />
        <circle cx="96" cy="112" r="14" fill="var(--color-accent-border)" opacity="0.45" />
        <rect
          x="156"
          y="78"
          width="60"
          height="112"
          rx="6"
          fill="var(--color-bg-fill)"
          stroke="var(--color-border-default)"
        />
        <circle cx="205" cy="136" r="3" fill="var(--color-text-tertiary)" />
        <line
          x1="10"
          x2="240"
          y1="190"
          y2="190"
          stroke="var(--color-border-strong)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      {/* Le QR collé sur la vitre. */}
      <span className="absolute top-[47%] left-[33%] w-[15%] rounded-[6px] bg-white p-1 text-[oklch(0.18_0.02_263)] shadow-raised">
        <QrGlyph seed={5} className="w-full" />
      </span>
      {/* Le téléphone du client et son faisceau. */}
      <span
        className="iv-pop absolute right-[-2%] bottom-[-6%] h-[58%] w-[25%] rotate-[-10deg] rounded-[14px] border-[3px] border-[oklch(0.3_0.006_263)] bg-bg-surface shadow-raised"
        style={{ animationDelay: "400ms" }}
      >
        <span className="absolute top-1.5 left-1/2 h-1.5 w-6 -translate-x-1/2 rounded-full bg-[oklch(0.3_0.006_263)]" />
        <span className="absolute inset-x-2 top-[38%] h-[38%] rounded-[6px] bg-accent-subtle">
          <span className="absolute inset-0 overflow-hidden rounded-[6px]">
            <span className="absolute inset-x-0 -top-[20%] h-full animate-scan iv-loop">
              <span className="block h-[20%] bg-[linear-gradient(180deg,transparent,var(--color-accent-solid))]" />
            </span>
          </span>
        </span>
      </span>
      <svg
        viewBox="0 0 100 60"
        className="iv-pop absolute top-[44%] left-[46%] w-[36%]"
        style={{ animationDelay: "800ms" }}
        aria-hidden="true"
      >
        <path
          d="M2 14L92 44M2 34L92 48"
          stroke="var(--color-accent-solid)"
          strokeWidth="1.6"
          strokeDasharray="5.5 3.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}

/* ---- Les notifications --------------------------------------------------------------- */

const notes = [
  {
    app: "WhatsApp",
    icon: <ChatRoundDotsIcon />,
    tone: "bg-whatsapp-solid",
    text: "Bonjour, vous livrez à Bonapriso ?",
  },
  { app: "Appel", icon: <PhoneIcon />, tone: "bg-success-solid", text: "Un client vous appelle depuis votre page" },
  { app: "Itinéraire", icon: <RouteIcon />, tone: "bg-accent-solid", text: "Itinéraire demandé vers Rue Joss" },
];

export function NotifyArt() {
  return (
    <ul className="flex flex-col gap-2">
      {notes.map((note, index) => (
        <li
          key={note.app}
          className="iv-pop flex items-center gap-3 rounded-[20px] bg-bg-surface p-3 shadow-raised"
          style={{ animationDelay: `${250 + index * 650}ms` }}
        >
          <span
            className={cn(
              "grid size-10 shrink-0 place-items-center rounded-[11px] text-white squircle [&_svg]:size-5",
              note.tone,
            )}
          >
            {note.icon}
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="flex items-baseline justify-between gap-2">
              <span className="text-subhead font-semibold">{note.app}</span>
              <span className="text-caption text-text-tertiary">maintenant</span>
            </span>
            <span className="truncate text-subhead text-text-secondary">{note.text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
