import { fcfa, type PageV3 } from "@/features/public-page/v3/data";

/** Le reçu qui sort de l'imprimante : la commande WhatsApp, vue du comptoir. Montants d'exemple. */
export function ReceiptPrinter({ page }: { page: PageV3 }) {
  const lines = [
    { service: page.extra.services[0], n: 4 },
    { service: page.extra.services[1], n: 2 },
    { service: page.extra.services[2], n: 1 },
  ];
  const total = lines.reduce((sum, { service, n }) => sum + service.price * n, 0);
  return (
    <div className="w-[214px] text-start">
      <div className="relative z-10 h-9 rounded-[12px] bg-[linear-gradient(180deg,oklch(0.36_0.01_263),oklch(0.25_0.01_263))] shadow-[inset_0_1px_0_oklch(1_0_0/0.2),0_8px_18px_-6px_oklch(0_0_0/0.5)]">
        <span className="absolute inset-x-4 bottom-2 h-[5px] rounded-full bg-black/70" />
        <span className="absolute top-2.5 right-4 size-1.5 rounded-full bg-success-solid" />
      </div>
      <div className="-mt-[10px] overflow-hidden px-[18px] pb-4">
        <div className="v3-print bg-[oklch(0.99_0.003_90)] px-3.5 pt-5 pb-4 text-[oklch(0.25_0.01_263)] shadow-[0_10px_20px_-8px_oklch(0_0_0/0.35)] [clip-path:polygon(0_0,100%_0,100%_calc(100%-6px),95%_100%,90%_calc(100%-6px),85%_100%,80%_calc(100%-6px),75%_100%,70%_calc(100%-6px),65%_100%,60%_calc(100%-6px),55%_100%,50%_calc(100%-6px),45%_100%,40%_calc(100%-6px),35%_100%,30%_calc(100%-6px),25%_100%,20%_calc(100%-6px),15%_100%,10%_calc(100%-6px),5%_100%,0_calc(100%-6px))]">
          <p className="text-center text-[12.5px] font-[580]">{page.name}</p>
          <p className="text-center text-[10.5px] opacity-60">Commande d&apos;exemple</p>
          <ul className="mt-3 flex flex-col gap-1.5 border-y border-dashed border-black/25 py-2.5 text-[11px]">
            {lines.map(({ service, n }) => (
              <li key={service.id} className="flex justify-between gap-2">
                <span className="truncate">
                  {n} × {service.name}
                </span>
                <span className="tabular whitespace-nowrap">{(service.price * n).toLocaleString("fr-FR")}</span>
              </li>
            ))}
          </ul>
          <p className="flex justify-between pt-2 text-[12.5px] font-[580]">
            Total <span className="tabular">{fcfa(total)}</span>
          </p>
          <p className="pt-1 text-[10.5px] opacity-60">Reçue par WhatsApp à 7:42</p>
        </div>
      </div>
    </div>
  );
}
