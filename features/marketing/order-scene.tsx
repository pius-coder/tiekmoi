"use client";

import { CheckReadIcon } from "@solar-icons/react/linear/check-read";
import { ShopMark } from "@/features/public-page/components/marks";
import {
  orderMessage,
  OrderButton,
  OrderProvider,
  OrderStepper,
  Rolling,
  useOrder,
} from "@/features/public-page/components/order";
import { QrMini } from "@/features/public-page/components/qr-mini";
import type { PublicPage } from "@/features/public-page/types";
import { fcfa } from "@/features/public-page/utils";
import { cn } from "@/lib/utils";
import { InView } from "./in-view";
import { ReceiptPrinter } from "./receipt";

/*
 * La commande qui s'écrit toute seule : à gauche les vrais articles de la page, à droite le
 * vrai message WhatsApp qu'ils composent. On touche +, la phrase change.
 */

function Message({ page }: { page: PublicPage }) {
  const { basket, total } = useOrder();
  const lines = orderMessage(page, basket).split("\n");
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[30px] bg-bg-surface shadow-(--shadow-border)">
      <div className="flex items-center gap-3 border-b border-border-separator px-4 py-3">
        <span className="grid size-10 place-items-center rounded-full bg-bg-fill text-text-primary">
          <ShopMark page={page} />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[16px] font-[550]">{page.name}</span>
          <span className="text-[13px] text-text-secondary">Conversation d&apos;exemple</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2 bg-bg-sunken p-4">
        <div className="ms-auto max-w-[92%] rounded-[20px] rounded-ee-[6px] bg-chat-out px-3.5 pt-2.5 pb-2 text-[15px] leading-[1.45] shadow-[0_1px_1px_oklch(0_0_0/0.08)]">
          {lines.map((line) => (
            <p
              key={line.replace(/\d+/g, "#")}
              className={cn("tm-digit !block", line.startsWith("Total") && "font-[560]")}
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
          <p className="flex items-center justify-end gap-1 pt-0.5 text-[11.5px] text-text-secondary">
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
  pageUrl,
  initial,
}: {
  page: PublicPage;
  pageUrl: string;
  initial: Record<string, number>;
}) {
  const services = page.services ?? [];
  return (
    <OrderProvider services={services} initial={initial}>
      <div className="grid grid-cols-[minmax(0,1fr)] items-stretch gap-3 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)_17rem]">
        <ul className="flex flex-col divide-y divide-border-separator rounded-[30px] bg-bg-surface px-4 py-1.5 shadow-(--shadow-border) sm:px-5">
          {services.map((service) => {
            const photo = page.gallery.find((entry) => entry.url === service.photo);
            return (
              <li key={service.id} className="flex flex-1 items-center gap-3.5 py-3">
                {photo ? (
                  <>
                    {/* oxlint-disable-next-line nextjs/no-img-element -- photo WebP légère */}
                    <img
                      src={photo.thumb ?? photo.url}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="size-16 shrink-0 rounded-[16px] object-cover img-outline squircle"
                    />
                  </>
                ) : null}
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <h3 className="text-[16px] leading-snug font-[530]">{service.name}</h3>
                  <p className="text-[14.5px] text-text-secondary tabular">{fcfa(service.price)}</p>
                </div>
                <OrderStepper service={service} />
              </li>
            );
          })}
        </ul>
        <Message page={page} />
        {/* Le comptoir : la même commande, imprimée, et le chevalet qui l'a fait venir. */}
        <InView className="flex flex-col items-center justify-between gap-5 rounded-[30px] bg-bg-sunken px-4 pt-7 pb-6 sm:max-lg:flex-row sm:max-lg:items-start sm:max-lg:justify-center">
          <ReceiptPrinter page={page} />
          <div className="flex -rotate-2 flex-col items-center rounded-[20px] bg-paper p-3 pb-2.5 text-text-on-paper shadow-raised">
            <QrMini url={pageUrl} className="size-[104px]" />
            <span className="mt-2 text-[13px] font-[560]">Scannez-moi</span>
          </div>
        </InView>
      </div>
    </OrderProvider>
  );
}
