"use client";

import { AddIcon } from "@solar-icons/react/linear/add";
import { MinusIcon } from "@solar-icons/react/linear/minus";
import * as React from "react";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import { WhatsAppBrandIcon } from "../brand-icons";
import { buildPageModel } from "../model";
import type { PublicPage, Service } from "../types";
import { fcfa, safeWhatsappUrl, sayDuration } from "../utils";

/*
 * La commande composée : on touche des articles, le total monte, et WhatsApp s'ouvre avec le
 * message déjà écrit. Ni compte, ni paiement en ligne : le commerçant confirme lui-même. Le
 * lien passe par safeWhatsappUrl (RG-12, RG-22). Sans WhatsApp, le même bouton porte l'action
 * suivante : lien choisi, appel, site.
 */

type Basket = Record<string, number>;

interface OrderApi {
  basket: Basket;
  count: number;
  total: number;
  minutes: number;
  add: (id: string, delta: number) => void;
}

const OrderContext = React.createContext<OrderApi | null>(null);

export function useOrder() {
  const api = React.use(OrderContext);
  if (!api) throw new Error("useOrder doit être appelé dans un OrderProvider");
  return api;
}

export function OrderProvider({
  services,
  initial = {},
  children,
}: {
  services: readonly Service[];
  /** Articles déjà choisis (démonstration). */
  initial?: Basket;
  children: React.ReactNode;
}) {
  const [basket, setBasket] = React.useState<Basket>(initial);
  const add = React.useCallback((id: string, delta: number) => {
    haptic("selection");
    setBasket((previous) => {
      const next = Math.max(0, Math.min(20, (previous[id] ?? 0) + delta));
      return { ...previous, [id]: next };
    });
  }, []);
  const api = React.useMemo<OrderApi>(() => {
    const chosen = services.map((service) => ({ service, n: basket[service.id] ?? 0 }));
    return {
      basket,
      add,
      count: chosen.reduce((sum, { n }) => sum + n, 0),
      total: chosen.reduce((sum, { service, n }) => sum + n * service.price, 0),
      minutes: chosen.reduce((sum, { service, n }) => sum + n * (service.minutes ?? 0), 0),
    };
  }, [add, basket, services]);
  return <OrderContext value={api}>{children}</OrderContext>;
}

/** Le message WhatsApp de la commande : une ligne par article, puis le total. */
export function orderMessage(page: PublicPage, basket: Basket): string {
  const lines = (page.services ?? [])
    .filter((service) => (basket[service.id] ?? 0) > 0)
    .map((service) => `• ${basket[service.id]} × ${service.name} (${fcfa(service.price * basket[service.id])})`);
  if (lines.length === 0) return page.whatsappMessage ?? `Bonjour ${page.name},`;
  const total = (page.services ?? []).reduce((sum, service) => sum + service.price * (basket[service.id] ?? 0), 0);
  const intent = page.orderVerb === "Réserver" ? "je voudrais réserver" : "je voudrais commander";
  return `Bonjour ${page.name}, ${intent} :\n${lines.join("\n")}\nTotal : ${fcfa(total)}\nEst-ce possible ?`;
}

/** Sans WhatsApp : le lien choisi par le commerce, sinon l'appel, sinon le site. */
function fallbackAction(page: PublicPage): { href: string; label: string } | null {
  const model = buildPageModel(page);
  if (model.ctaHref) return { href: model.ctaHref, label: page.cta?.label || "En savoir plus" };
  if (model.telHref) return { href: model.telHref, label: "Appeler" };
  if (model.siteHref) return { href: model.siteHref, label: "Voir le site" };
  return null;
}

/** Un nombre dont seul ce qui change bouge. */
export function Rolling({ value, className }: { value: string; className?: string }) {
  return (
    <span className={cn("tabular", className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {[...value].map((char, index) => (
          <span key={`${index - value.length}-${char}`} className="tm-digit whitespace-pre">
            {char}
          </span>
        ))}
      </span>
    </span>
  );
}

/** Le bouton d'un article : « + », puis un compteur qui s'ouvre vers la gauche. */
export function OrderStepper({
  service,
  floating = false,
}: {
  service: Service;
  /** Posé sur une photo. */ floating?: boolean;
}) {
  const { basket, add } = useOrder();
  const n = basket[service.id] ?? 0;
  const button =
    "grid size-9 place-items-center rounded-full transition-[scale,background-color,opacity,translate] duration-200 ease-out pressed:scale-[0.9] [--solar-stroke-width:2] [&_svg]:size-[17px] relative after:absolute after:-inset-1";
  return (
    <span className="relative flex h-9 w-[104px] shrink-0 items-center justify-end">
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 origin-right rounded-full transition-[clip-path,opacity] duration-400 ease-spring",
          floating ? "bg-bg-surface" : "bg-(--page-accent-subtle)",
          n > 0 ? "opacity-100 [clip-path:inset(0_round_18px)]" : "opacity-0 [clip-path:inset(0_0_0_68px_round_18px)]",
        )}
      />
      <button
        type="button"
        inert={n === 0}
        aria-label={`Retirer un ${service.name}`}
        onClick={() => add(service.id, -1)}
        className={cn(button, "text-(--page-accent-text)", n === 0 && "translate-x-5 opacity-0")}
      >
        <MinusIcon />
      </button>
      <span
        className={cn(
          "relative w-8 text-center text-[15px] font-[560] text-(--page-accent-text) transition-[opacity,translate] duration-200",
          n === 0 && "translate-x-3 opacity-0",
        )}
        aria-live="polite"
      >
        <Rolling value={String(n)} />
      </span>
      <button
        type="button"
        aria-label={`Ajouter ${service.name}`}
        onClick={() => add(service.id, 1)}
        className={cn(
          button,
          n > 0
            ? "text-(--page-accent-text)"
            : floating
              ? "bg-bg-surface text-text-primary shadow-[0_2px_8px_oklch(0_0_0/0.28)]"
              : "bg-bg-fill text-text-primary hover:bg-bg-fill-strong",
        )}
      >
        <AddIcon />
      </button>
    </span>
  );
}

/**
 * L'action principale de la page. Vide : « WhatsApp ». Avec des articles : le nombre, le
 * verbe et le total, dans le même bouton, qui ne change pas de place.
 */
export function OrderButton({
  page,
  className,
  idleLabel = "Écrire sur WhatsApp",
  main = false,
}: {
  page: PublicPage;
  className?: string;
  idleLabel?: string;
  /** Le bouton du haut de page : la barre du bas attend qu'il sorte de l'écran. */
  main?: boolean;
}) {
  const { basket, count, total, minutes } = useOrder();
  const whatsapp = safeWhatsappUrl(page.whatsapp || page.phone, orderMessage(page, basket));
  const fallback = whatsapp ? null : fallbackAction(page);
  const href = whatsapp || fallback?.href;
  if (!href) return null;
  const outside = href.startsWith("http");
  return (
    <a
      href={href}
      {...(outside ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      data-order-main={main || undefined}
      className={cn(
        "btn-solid flex min-w-0 items-center justify-center gap-2.5 rounded-full font-[550] whitespace-nowrap select-none",
        whatsapp
          ? "[--btn-color:var(--color-whatsapp-solid)] [--btn-color-hover:color-mix(in_oklab,var(--color-whatsapp-solid),black_6%)]"
          : "[--btn-color-hover:color-mix(in_oklab,var(--page-accent),black_6%)] [--btn-color:var(--page-accent)] [--color-text-on-accent:var(--page-accent-ink)]",
        "transition-[scale] duration-200 ease-out pressed:scale-[0.97] [&_svg]:size-5 [&_svg]:shrink-0",
        className,
      )}
    >
      {whatsapp ? <WhatsAppBrandIcon /> : null}
      {count === 0 ? (
        <span key="idle" className="tm-digit truncate">
          {fallback?.label ?? idleLabel}
        </span>
      ) : (
        <span key="order" className="flex min-w-0 items-center gap-2">
          <span className="truncate">{page.orderVerb ?? "Commander"}</span>
          <span aria-hidden="true" className="opacity-50">
            ·
          </span>
          <Rolling value={fcfa(total)} />
          {minutes > 0 ? <span className="opacity-75">· {sayDuration(minutes)}</span> : null}
        </span>
      )}
    </a>
  );
}

/**
 * La commande suit le client : dès qu'un article est choisi et que le bouton du haut n'est
 * plus à l'écran, la même action remonte du bas. Jamais deux boutons pleins à la fois.
 */
export function OrderDock({ page }: { page: PublicPage }) {
  const { count } = useOrder();
  const root = React.useRef<HTMLDivElement>(null);
  const [away, setAway] = React.useState(false);

  React.useEffect(() => {
    const main = root.current?.closest("[data-page]")?.querySelector("[data-order-main]");
    if (!main || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setAway(!entry.isIntersecting), {
      rootMargin: "-64px 0px 0px 0px",
    });
    observer.observe(main);
    return () => observer.disconnect();
  }, []);

  const shown = count > 0 && away;
  return (
    <div ref={root} className="pointer-events-none sticky bottom-0 z-30 h-0">
      <div
        inert={!shown}
        className={cn(
          "absolute inset-x-0 bottom-0 flex justify-center bg-linear-to-t from-bg-page from-35% to-transparent px-4 pt-10 pb-[max(1rem,env(safe-area-inset-bottom))]",
          "transition-[translate,opacity] duration-450 ease-sheet",
          shown ? "opacity-100" : "translate-y-full opacity-0",
        )}
      >
        <OrderButton
          page={page}
          className="pointer-events-auto h-[54px] w-full max-w-[26rem] px-5 text-[16.5px] shadow-[0_12px_28px_-8px_oklch(0_0_0/0.45)]"
        />
      </div>
    </div>
  );
}
