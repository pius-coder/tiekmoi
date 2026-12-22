"use client";

import { CheckReadIcon } from "@solar-icons/react/linear/check-read";
import { fcfa, type PageV3, photoUrl } from "@/features/public-page/v3/data";
import { ShopMark } from "@/features/public-page/v3/marks";
import {
  orderMessage,
  OrderButton,
  OrderProvider,
  OrderStepper,
  Rolling,
  useOrder,
} from "@/features/public-page/v3/order";
import { cn } from "@/lib/utils";

/*
 * La commande qui s'écrit toute seule : à gauche les vrais articles de la page, à droite le
 * vrai message WhatsApp qu'ils composent. On touche +, la phrase change.
 */

function Message({ page }: { page: PageV3 }) {
  const { basket, total } = useOrder();
  const lines = orderMessage(page, basket).split("\n");
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[30px] bg-bg-surface shadow-raised">
      <div className="flex items-center gap-3 border-b border-border-separator px-4 py-3">
        <span className="grid size-10 place-items-center rounded-full bg-(--page-accent-subtle) text-(--page-accent-text)">
          <ShopMark page={page} />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[16px] font-[550]">{page.name}</span>
          <span className="text-[13px] text-text-secondary">Conversation d&apos;exemple</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2 bg-[light-dark(oklch(0.955_0.008_150),oklch(0.17_0.012_200))] p-4">
        <div className="ms-auto max-w-[92%] rounded-[20px] rounded-ee-[6px] bg-[light-dark(oklch(0.93_0.06_152),oklch(0.36_0.06_160))] px-3.5 pt-2.5 pb-2 text-[15px] leading-[1.45] shadow-[0_1px_1px_oklch(0_0_0/0.08)]">
          {lines.map((line) => (
            <p
              key={line.replace(/\d+/g, "#")}
              className={cn("v3-digit !block", line.startsWith("Total") && "font-[560]")}
            >
              {line.startsWith("Total") ? (
                <>
                  Total : <Rolling value={fcfa(total)} />
                </>
              ) : (
                line
              )}
            </p>
          ))}
          <p className="flex items-center justify-end gap-1 pt-0.5 text-[11.5px] opacity-60">
            12:04 <CheckReadIcon className="size-3.5 [--solar-stroke-width:2]" aria-hidden="true" />
          </p>
        </div>
      </div>
      <div className="p-3">
        <OrderButton page={page} className="h-12 w-full px-4 text-[16px]" />
      </div>
    </div>
  );
}

export function OrderScene({
  page,
  initial,
  count = 4,
}: {
  page: PageV3;
  initial: Record<string, number>;
  count?: number;
}) {
  return (
    <OrderProvider services={page.extra.services} initial={initial}>
      <div className="grid items-stretch gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        <ul className="flex flex-col divide-y divide-border-separator rounded-[30px] bg-bg-surface px-4 py-1.5 shadow-(--shadow-border) sm:px-5">
          {page.extra.services.slice(0, count).map((service) => (
            <li key={service.id} className="flex flex-1 items-center gap-3.5 py-3">
              {service.photo ? (
                <>
                  {/* oxlint-disable-next-line nextjs/no-img-element -- photo WebP légère */}
                  <img
                    src={photoUrl(page.slug, service.photo, 480)}
                    alt=""
                    loading="lazy"
                    className="size-[72px] shrink-0 rounded-[16px] object-cover img-outline squircle"
                  />
                </>
              ) : null}
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <h3 className="text-[17px] leading-snug font-[530]">{service.name}</h3>
                <p className="text-[14.5px] text-text-secondary">{service.detail}</p>
                <p className="text-[15px] tabular">{fcfa(service.price)}</p>
              </div>
              <OrderStepper service={service} />
            </li>
          ))}
        </ul>
        <Message page={page} />
      </div>
    </OrderProvider>
  );
}
