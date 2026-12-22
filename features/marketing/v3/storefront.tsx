import { Awning } from "@/features/public-page/v3/awning";
import type { PageV3 } from "@/features/public-page/v3/data";
import { HangingSign } from "@/features/public-page/v3/hanging-sign";
import { ShopMark } from "@/features/public-page/v3/marks";
import { CoverPhoto } from "@/features/public-page/v3/panels";
import { QrMini } from "@/features/public-page/v3/qr-mini";
import { cn } from "@/lib/utils";

/*
 * Une devanture, faite de vrais composants : l'auvent et l'enseigne de la page commerce, la
 * vraie photo du commerce dans la vitrine, son vrai QR code collé sur la vitre. En thème
 * sombre il fait nuit : la vitrine et l'imposte s'allument.
 */
export function Storefront({
  page,
  className,
  door = "right",
}: {
  page: PageV3;
  className?: string;
  door?: "left" | "right";
}) {
  return (
    <span className={cn("relative block w-full", className)}>
      {/* Étage : mur crépi, deux fenêtres à persiennes. */}
      <span className="relative flex h-[92px] justify-around rounded-t-[10px] bg-[light-dark(color-mix(in_oklab,var(--page-accent)_14%,oklch(0.965_0.006_263)),color-mix(in_oklab,var(--page-accent)_16%,oklch(0.24_0.02_268)))] px-6 pt-5 shadow-[inset_0_6px_0_light-dark(oklch(0_0_0/0.05),oklch(1_0_0/0.05))]">
        {[0, 1].map((i) => (
          <span
            key={i}
            className="h-[62px] w-[64px] rounded-t-[5px] bg-[repeating-linear-gradient(180deg,light-dark(oklch(1_0_0/0.75),oklch(1_0_0/0.09))_0_5px,light-dark(oklch(0_0_0/0.07),oklch(0_0_0/0.3))_5px_7px)] shadow-[0_0_0_4px_light-dark(oklch(1_0_0/0.8),oklch(1_0_0/0.07))]"
          />
        ))}
      </span>
      {/* Bandeau : la marque et le nom. */}
      <span className="relative z-10 flex h-[50px] items-center justify-center gap-2.5 bg-(--page-accent) text-(--page-accent-ink) shadow-[inset_0_1px_0_oklch(1_0_0/0.25),inset_0_-1px_0_oklch(0_0_0/0.2)]">
        <span className="grid size-8 place-items-center">
          <ShopMark page={page} className="size-full" />
        </span>
        <span className="text-[17px] font-[560] tracking-[-0.015em] whitespace-nowrap">{page.name}</span>
      </span>
      {/* Rez-de-chaussée. */}
      <span
        className={cn(
          "relative flex h-[218px] gap-3 bg-[light-dark(oklch(0.93_0.008_263),oklch(0.2_0.018_268))] px-3 pt-[34px]",
          door === "left" && "flex-row-reverse",
        )}
      >
        <Awning stripe={24} height={22} className="z-20 h-12 [--safe-top:0px] !inset-x-0" />
        <span className="relative mb-7 flex-1 overflow-hidden rounded-[4px] ring-[5px] ring-[light-dark(oklch(0.99_0.002_263),oklch(0.32_0.02_268))]">
          <CoverPhoto page={page} />
          {/* Reflet de la vitre et lumière du soir. */}
          <span className="absolute inset-0 bg-[linear-gradient(115deg,oklch(1_0_0/0.34),transparent_24%,transparent_56%,oklch(1_0_0/0.13)_57%,transparent_70%)] dark:bg-[linear-gradient(180deg,oklch(0.85_0.12_75/0.2),transparent_60%)]" />
          <span className="absolute right-2.5 bottom-2.5 rounded-[9px] bg-white p-1.5 text-(--page-accent) shadow-[0_4px_12px_oklch(0_0_0/0.35)]">
            <QrMini url={`https://tiekmoi.com/b/${page.slug}`} className="size-[52px]" />
          </span>
          <HangingSign
            hours={page.hours}
            timezone={page.timezone}
            className="absolute top-[14px] left-2.5 origin-top-left scale-[0.72]"
          />
        </span>
        <span className="relative w-[74px] shrink-0 rounded-t-[5px] bg-[linear-gradient(180deg,light-dark(oklch(0.6_0.03_240/0.5),oklch(0.8_0.12_75/0.5)),light-dark(oklch(0.75_0.03_240/0.55),oklch(0.55_0.1_70/0.35)))] ring-[5px] ring-(--page-accent)">
          <span className="absolute top-1/2 left-2 h-9 w-[5px] rounded-full bg-gold-solid shadow-[0_1px_2px_oklch(0_0_0/0.4)]" />
          <span className="absolute inset-0 bg-[linear-gradient(115deg,oklch(1_0_0/0.3),transparent_40%)]" />
          <span className="absolute inset-x-0 bottom-0 h-7 bg-(--page-accent)" />
        </span>
      </span>
    </span>
  );
}

/** Le taxi jaune de Douala, vu de côté. */
export function Taxi({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 210 78" aria-hidden="true" className={className}>
      <ellipse cx="105" cy="71" rx="98" ry="5" className="fill-black/25" />
      <path
        d="M10 54C8 44 12 38 22 36L50 31C60 18 70 12 88 11H122C138 11 150 18 163 31L190 36C199 38 203 44 202 55C202 60 198 62 193 62H18C13 62 11 60 10 54Z"
        className="fill-[oklch(0.86_0.17_92)]"
      />
      <path d="M10 54C10 60 13 62 18 62H193C198 62 202 60 202 54C140 50 70 50 10 54Z" className="fill-black/14" />
      <path
        d="M60 31C68 21 75 17 88 17H101V32H58ZM107 17H121C134 17 143 22 153 31L152 32H107Z"
        className="fill-[light-dark(oklch(0.42_0.03_240),oklch(0.26_0.03_250))]"
      />
      <path d="M64 30C70 22 77 19 86 19L78 31Z" className="fill-white/30" />
      <rect x="93" y="3.5" width="24" height="8" rx="2.5" className="fill-white" />
      <text x="105" y="9.8" textAnchor="middle" className="fill-black text-[6.4px] font-bold">
        TAXI
      </text>
      <path d="M104 33V60" className="stroke-black/20" strokeWidth="1.2" />
      <path d="M112 40H121" className="stroke-black/45" strokeWidth="2" strokeLinecap="round" />
      <path d="M194 41C199 42 201 45 201 49H191C190 45 191 42 194 41Z" className="fill-[oklch(0.98_0.05_95)]" />
      <path d="M12 42H20C21 45 20 48 18 50H10C10 46 10 44 12 42Z" className="fill-danger-solid" />
      {[48, 162].map((x) => (
        <g key={x} className="taxi-wheel" style={{ transformOrigin: `${x}px 60px` }}>
          <circle cx={x} cy="60" r="13" className="fill-[oklch(0.2_0.01_263)]" />
          <circle cx={x} cy="60" r="7" className="fill-[oklch(0.78_0.01_263)]" />
          <path d={`M${x} 54V66M${x - 6} 60H${x + 6}`} className="stroke-black/45" strokeWidth="1.6" />
        </g>
      ))}
    </svg>
  );
}
