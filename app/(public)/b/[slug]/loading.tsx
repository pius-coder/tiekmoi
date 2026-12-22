import { Skeleton } from "@/components/ui/display";

/** Même silhouette que la page : couverture fondue, nom et logo, action, onglets, articles. */
export default function PublicBusinessLoading() {
  return (
    <main className="min-h-dvh pb-24" aria-busy="true" aria-label="Chargement de la page">
      <Skeleton className="h-[330px] w-full rounded-none mask-[linear-gradient(180deg,#000_46%,transparent)]" />
      <div className="mx-auto flex w-full max-w-[34rem] flex-col px-5">
        <div className="-mt-14 flex items-end justify-between gap-4">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="size-[104px] rounded-full ring-4 ring-bg-page" />
        </div>
        <Skeleton className="mt-3 h-5 w-40" />
        <div className="mt-6 flex gap-2">
          <Skeleton className="h-[50px] flex-1 rounded-full" />
          <Skeleton className="size-[50px] rounded-full" />
          <Skeleton className="size-[50px] rounded-full" />
        </div>
        <Skeleton className="mt-7 h-[42px] w-full rounded-full" />
        <div className="mt-6 flex flex-col gap-5">
          {["a", "b", "c"].map((key) => (
            <div key={key} className="flex items-center gap-3">
              <Skeleton className="size-[62px] rounded-[15px]" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-40 max-w-full" />
                <Skeleton className="h-4 w-24" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
