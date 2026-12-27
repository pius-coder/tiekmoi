"use client";

import * as React from "react";
import { Field as FieldPrimitive } from "@base-ui/react/field";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { CloseCircleIcon } from "@solar-icons/react/bold/close-circle";
import { DangerCircleIcon } from "@solar-icons/react/bold/danger-circle";
import { cn } from "@/lib/utils";

/*
 * Champs. Règles appliquées :
 *  - 17 px de texte : jamais sous 16 px, sinon Safari iOS zoome toute la page (better-typography)
 *  - un vrai libellé, jamais le placeholder (better-accessibility)
 *  - le contour atteint 3:1 contre la surface (mesuré dans src/design/colors.json)
 *  - une erreur = icône + texte, pas une bordure rouge seule
 *  - bouton « effacer » en fin de champ pendant la saisie, comme sur iPhone
 */

export function Field({ className, ...props }: FieldPrimitive.Root.Props) {
  return (
    <FieldPrimitive.Root data-slot="field" className={cn("group/field flex flex-col gap-1.5", className)} {...props} />
  );
}

export function FieldLabel({ className, ...props }: FieldPrimitive.Label.Props) {
  return (
    <FieldPrimitive.Label
      data-slot="field-label"
      className={cn(
        "ps-1 text-subhead font-medium text-text-secondary group-data-disabled/field:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export function FieldDescription({ className, ...props }: FieldPrimitive.Description.Props) {
  return (
    <FieldPrimitive.Description
      data-slot="field-description"
      className={cn("ps-1 text-footnote text-text-secondary text-pretty", className)}
      {...props}
    />
  );
}

export function FieldError({ className, children, ...props }: FieldPrimitive.Error.Props) {
  return (
    <FieldPrimitive.Error
      data-slot="field-error"
      className={cn("flex items-start gap-1.5 ps-1 text-footnote font-medium text-danger-text", className)}
      {...props}
    >
      <DangerCircleIcon className="mt-px size-4 shrink-0" />
      <span>{children}</span>
    </FieldPrimitive.Error>
  );
}

const controlBox = cn(
  "group/control relative flex min-h-12 w-full items-center gap-2 rounded-full bg-bg-sunken px-4.5",
  "shadow-[inset_0_0_0_1px_var(--color-border-default)] transition-[box-shadow] duration-150 ease-out",
  "has-[:focus-visible]:shadow-[inset_0_0_0_2px_var(--color-border-focus)]",
  "has-[[data-invalid]]:shadow-[inset_0_0_0_1.5px_var(--color-danger-solid)]",
  "has-[[data-disabled]]:opacity-50",
);

type TextFieldProps = Omit<InputPrimitive.Props, "size"> & {
  /** Élément avant la saisie : indicatif « +237 », icône. */
  leading?: React.ReactNode;
  /** Élément après la saisie : unité, bouton. */
  trailing?: React.ReactNode;
  /** Affiche le bouton d'effacement pendant la saisie. Vrai par défaut. */
  clearable?: boolean;
};

export function TextField({
  className,
  leading,
  trailing,
  clearable = true,
  value,
  defaultValue,
  onValueChange,
  ...props
}: TextFieldProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [inner, setInner] = React.useState(() => String(defaultValue ?? ""));
  const current = value !== undefined ? String(value) : inner;

  return (
    <div className={controlBox} data-slot="text-field">
      {leading ? (
        <span className="flex shrink-0 items-center text-body text-text-secondary [&_svg]:size-5">{leading}</span>
      ) : null}
      <InputPrimitive
        ref={inputRef}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(next, details) => {
          if (value === undefined) setInner(next);
          onValueChange?.(next, details);
        }}
        className={cn(
          "peer h-12 min-w-0 flex-1 bg-transparent text-body text-text-primary caret-accent-solid outline-none",
          "placeholder:text-text-tertiary",
          className,
        )}
        {...props}
      />
      {clearable && current && !props.disabled && !props.readOnly ? (
        <button
          type="button"
          tabIndex={-1}
          aria-label="Effacer"
          onPointerDown={(event) => event.preventDefault()}
          onClick={() => {
            const input = inputRef.current;
            if (!input) return;
            const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
            setter?.call(input, "");
            input.dispatchEvent(new Event("input", { bubbles: true }));
            input.focus();
          }}
          className={cn(
            "relative -me-1 grid size-6 shrink-0 place-items-center text-text-tertiary transition-[opacity,scale] duration-150 ease-out",
            "opacity-0 group-focus-within/control:opacity-100 pressed:scale-90",
            "after:absolute after:-inset-2.5",
          )}
        >
          <CloseCircleIcon className="size-[18px]" />
        </button>
      ) : null}
      {trailing ? (
        <span className="flex shrink-0 items-center text-body text-text-secondary [&_svg]:size-5">{trailing}</span>
      ) : null}
    </div>
  );
}

/** Zone de texte qui grandit avec son contenu (field-sizing), entre `minRows` et `maxRows`. */
export function TextArea({
  className,
  minRows = 3,
  maxRows = 8,
  ...props
}: React.ComponentProps<"textarea"> & { minRows?: number; maxRows?: number }) {
  return (
    <div className={cn(controlBox, "items-start rounded-[20px] py-3 squircle")} data-slot="text-area">
      <FieldPrimitive.Control
        render={
          <textarea
            style={{
              minHeight: `calc(${minRows} * 1.47em)`,
              maxHeight: `calc(${maxRows} * 1.47em)`,
            }}
          />
        }
        className={cn(
          "w-full resize-none bg-transparent text-body text-text-primary caret-accent-solid outline-none [field-sizing:content]",
          "placeholder:text-text-tertiary",
          className,
        )}
        {...(props as FieldPrimitive.Control.Props)}
      />
    </div>
  );
}
