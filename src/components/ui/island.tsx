"use client";

import * as React from "react";
import { Toast } from "@base-ui/react/toast";
import { CheckCircleIcon } from "@solar-icons/react/bold/check-circle";
import { DangerCircleIcon } from "@solar-icons/react/bold/danger-circle";
import { InfoCircleIcon } from "@solar-icons/react/bold/info-circle";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import { Spinner } from "./spinner";

/*
 * « Île » : les notifications prennent la forme de la Dynamic Island. Une capsule noire,
 * toujours sombre (color-scheme: dark, donc les jetons prennent leur valeur nocturne), qui
 * naît petite en haut de l'écran et s'étire jusqu'à son contenu. Une seule visible à la
 * fois ; on la chasse vers le haut. Une notification qui porte une action reste jusqu'à
 * ce qu'on la ferme (better-accessibility : rien d'utile ne disparaît sur minuterie).
 */

type IslandType = "success" | "error" | "info" | "loading";
type IslandOptions = {
  title: React.ReactNode;
  description?: React.ReactNode;
  type?: IslandType;
  timeout?: number;
  action?: { label: string; onClick: () => void };
};

const icons: Record<IslandType, React.ReactNode> = {
  success: <CheckCircleIcon className="size-7 text-success-text" />,
  error: <DangerCircleIcon className="size-7 text-danger-text" />,
  info: <InfoCircleIcon className="size-7 text-accent-text" />,
  loading: <Spinner label="" aria-hidden="true" className="size-5 text-white" />,
};

export function IslandProvider({ children }: { children: React.ReactNode }) {
  return (
    <Toast.Provider limit={3} timeout={3200}>
      {children}
      <Toast.Portal>
        <Toast.Viewport
          className={cn(
            "fixed top-[max(0.625rem,env(safe-area-inset-top))] left-1/2 z-[60] h-[3.25rem] w-[min(23rem,calc(100vw-1.5rem))] -translate-x-1/2",
            "[color-scheme:dark]",
          )}
        >
          <IslandList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

function IslandList() {
  const { toasts } = Toast.useToastManager();
  return toasts.map((toast) => (
    <Toast.Root
      key={toast.id}
      toast={toast}
      swipeDirection="up"
      className={cn(
        "absolute inset-x-0 top-0 mx-auto w-fit max-w-full origin-top select-none",
        "rounded-full bg-black text-white shadow-[0_10px_30px_-8px_oklch(0_0_0/0.45)]",
        /* une seule île visible : les suivantes attendent derrière */
        "opacity-[calc(1-min(var(--toast-index),1))] [transform:translateY(var(--toast-swipe-movement-y))]",
        "transition-[transform,scale,opacity,filter] duration-450 ease-spring data-swiping:duration-0",
        "data-starting-style:scale-[0.55] data-starting-style:opacity-0 motion-safe:data-starting-style:blur-[6px] data-starting-style:[transform:translateY(-0.5rem)]",
        "data-ending-style:scale-[0.92] data-ending-style:opacity-0 data-ending-style:duration-200 data-ending-style:[transform:translateY(-0.5rem)]",
        "data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-120%))]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus",
      )}
    >
      <Toast.Content className="flex h-[3.25rem] items-center gap-2.5 ps-3 pe-4">
        <span className="grid size-7 shrink-0 place-items-center" aria-hidden="true">
          {icons[(toast.type as IslandType) ?? "info"] ?? icons.info}
        </span>
        <span className="flex min-w-0 flex-col">
          <Toast.Title className="truncate text-subhead font-semibold" />
          <Toast.Description className="truncate text-footnote text-white/65" />
        </span>
        {toast.actionProps ? (
          <Toast.Action
            className={cn(
              "ms-2 h-8 shrink-0 rounded-full bg-white/16 px-3.5 text-subhead font-semibold text-white",
              "transition-[scale,background-color] duration-150 ease-out pressed:scale-[0.94] pressed:bg-white/24",
            )}
          />
        ) : null}
      </Toast.Content>
    </Toast.Root>
  ));
}

/** Notifications : `const island = useIsland(); island.success("Page publiée")`. */
export function useIsland() {
  const manager = Toast.useToastManager();
  return React.useMemo(() => {
    const show = ({ title, description, type = "info", timeout, action }: IslandOptions) => {
      if (type === "success") haptic("success");
      if (type === "error") haptic("error");
      return manager.add({
        title,
        description,
        type,
        timeout: action || type === "loading" ? 0 : timeout,
        priority: type === "error" ? "high" : "low",
        actionProps: action ? { children: action.label, onClick: action.onClick } : undefined,
      });
    };
    return {
      show,
      success: (title: React.ReactNode, description?: React.ReactNode) => show({ title, description, type: "success" }),
      error: (title: React.ReactNode, description?: React.ReactNode) => show({ title, description, type: "error" }),
      info: (title: React.ReactNode, description?: React.ReactNode) => show({ title, description, type: "info" }),
      /** Une île « en cours », qui devient succès ou erreur sans disparaître entre les deux. */
      async track<T>(
        promise: Promise<T>,
        messages: { loading: React.ReactNode; success: React.ReactNode; error: React.ReactNode },
      ) {
        const id = show({ title: messages.loading, type: "loading" });
        try {
          const result = await promise;
          haptic("success");
          manager.update(id, { title: messages.success, type: "success", timeout: 2600 });
          return result;
        } catch (error) {
          haptic("error");
          manager.update(id, { title: messages.error, type: "error", timeout: 4000 });
          throw error;
        }
      },
      close: (id: string) => manager.close(id),
    };
  }, [manager]);
}
