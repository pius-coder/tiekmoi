import { CardIcon } from "@solar-icons/react/linear/card";
import { WalletMoneyIcon } from "@solar-icons/react/linear/wallet-money";
import type * as React from "react";
import { cn } from "@/lib/utils";
import type { PaymentMethod } from "../types";

/*
 * Les moyens de paiement acceptés. On les reconnaît à leur logo, pas à leur nom : les deux
 * portefeuilles mobiles montrent leur image (public/payments/), les autres une icône. Les
 * logos restent la propriété de MTN, d'Orange et de Yango ; ils disent seulement ce que le
 * commerce accepte, ou ce que le bouton ouvre.
 */
const methods: Record<PaymentMethod, { label: string; src?: string; icon?: React.ReactNode }> = {
  momo: { label: "MTN MoMo", src: "/payments/mtn-momo.webp" },
  orange: { label: "Orange Money", src: "/payments/orange-money.webp" },
  especes: { label: "Espèces", icon: <WalletMoneyIcon /> },
  carte: { label: "Carte", icon: <CardIcon /> },
};

export function PaymentLogos({ accepted, className }: { accepted: readonly PaymentMethod[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {accepted.map((key) => {
        const method = methods[key];
        return (
          <li key={key}>
            {method.src ? (
              <>
                {/* oxlint-disable-next-line nextjs/no-img-element -- logo WebP de 216 px, sans surcoût client */}
                <img
                  src={method.src}
                  alt={method.label}
                  width={72}
                  height={72}
                  loading="lazy"
                  decoding="async"
                  className="size-[72px] rounded-[18px] img-outline squircle"
                />
              </>
            ) : (
              <span className="flex size-[72px] flex-col items-center justify-center gap-1.5 rounded-[18px] bg-bg-surface text-[12.5px] font-medium text-text-secondary shadow-(--shadow-border) squircle [--solar-stroke-width:1.6] [&_svg]:size-6">
                {method.icon}
                {method.label}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Le logo de Yango, sur le bouton qui ouvre la course. Décoratif : le bouton porte le nom. */
export function YangoLogo({ className }: { className?: string }) {
  return (
    <>
      {/* oxlint-disable-next-line nextjs/no-img-element -- logo WebP de 216 px, sans surcoût client */}
      <img
        src="/partners/yango.webp"
        alt=""
        width={40}
        height={40}
        loading="lazy"
        decoding="async"
        className={cn("shrink-0 object-cover", className)}
      />
    </>
  );
}
