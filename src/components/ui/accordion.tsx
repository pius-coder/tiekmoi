"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";
import { cn } from "@/lib/utils";

/*
 * Questions dépliables, sous forme de liste groupée (Réglages). Les réponses restent dans le
 * HTML même repliées (hidden="until-found") : la recherche du navigateur les trouve, et les
 * moteurs de recherche et de réponse les lisent.
 */

export function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      hiddenUntilFound
      className={cn("flex flex-col overflow-hidden rounded-xl bg-bg-surface shadow-border squircle", className)}
      {...props}
    />
  );
}

export function AccordionItem({
  question,
  children,
  value,
}: {
  question: React.ReactNode;
  children: React.ReactNode;
  value: string;
}) {
  return (
    <AccordionPrimitive.Item
      value={value}
      className="group/accordion relative after:absolute after:start-4 after:end-0 after:bottom-0 after:h-px after:bg-border-separator last:after:hidden"
    >
      <AccordionPrimitive.Header className="m-0">
        <AccordionPrimitive.Trigger
          className={cn(
            "flex min-h-14 w-full cursor-pointer items-center gap-3 px-4 py-3 text-start text-headline select-none",
            "transition-[background-color] duration-300 ease-out pressed:bg-bg-pressed pressed:duration-0",
            "focus-visible:-outline-offset-2",
          )}
        >
          <span className="flex-1 text-balance">{question}</span>
          <AltArrowDownIcon
            aria-hidden="true"
            className="size-[18px] shrink-0 text-text-tertiary transition-[rotate] duration-300 ease-spring [--solar-stroke-width:2] group-data-[open]/accordion:rotate-180"
          />
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Panel
        className={cn(
          "h-(--accordion-panel-height) overflow-hidden transition-[height] duration-300 ease-spring",
          "data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none",
        )}
      >
        <div className="px-4 pb-4 text-callout text-text-secondary text-pretty">{children}</div>
      </AccordionPrimitive.Panel>
    </AccordionPrimitive.Item>
  );
}
