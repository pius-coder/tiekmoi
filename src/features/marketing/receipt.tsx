"use client";

import { Rolling, useOrder } from "@/features/public-page/components/order";
import type { PublicPage } from "@/features/public-page/types";
import { fcfa } from "@/features/public-page/utils";

/*
 * Le reçu qui sort de l'imprimante : la commande composée à côté, vue du comptoir. Il
 * s'imprime quand il arrive à l'écran, puis suit chaque article ajouté ou retiré.
 */
export function ReceiptPrinter({ page }: { page: PublicPage }) {
  const { basket, total } = useOrder();
  const lines = (page.services ?? []).filter((service) => (basket[service.id] ?? 0) > 0);
  return (
    <div className="w-[230px] text-start">
      <div className="relative z-10 h-9 rounded-[12px] bg-text-on-paper shadow-[inset_0_1px_0_oklch(1_0_0/0.2),0_8px_18px_-6px_oklch(0_0_0/0.5)]">
        <span className="absolute inset-x-4 bottom-2 h-[5px] rounded-full bg-black/70" />
        <span className="absolute top-2.5 right-4 size-1.5 rounded-full bg-success-solid" />
      </div>
      <div className="-mt-[10px] overflow-hidden px-[18px] pb-5">
        <div className="tm-print tm-torn bg-paper px-3.5 pt-5 pb-4 text-text-on-paper">
          <p className="text-center text-[13px] font-[580]">{page.name}</p>
          <p className="text-center text-[11px] text-text-on-paper-muted">Commande d&apos;exemple</p>
          <ul className="mt-3 flex min-h-[84px] flex-col gap-1.5 border-y border-dashed border-black/25 py-2.5 text-[11.5px]">
            {lines.map((service) => (
              <li key={service.id} className="tm-digit !flex justify-between gap-2">
                <span className="truncate">
                  {basket[service.id]} × {service.name}
                </span>
                <span className="whitespace-nowrap tabular">
                  {(service.price * basket[service.id]).toLocaleString("fr-FR")}
                </span>
              </li>
            ))}
            {lines.length === 0 ? <li className="text-text-on-paper-muted">Aucun article</li> : null}
          </ul>
          <p className="flex justify-between pt-2 text-[13px] font-[580]">
            Total <Rolling value={fcfa(total)} />
          </p>
          <p className="pt-1 text-[11px] text-text-on-paper-muted">Reçue par WhatsApp</p>
        </div>
      </div>
    </div>
  );
}
