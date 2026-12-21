import { Skeleton } from "@/components/ui/display";

export default function PublicBusinessLoading() {
  return (
    <main className="min-h-dvh pb-32" aria-busy="true" aria-label="Chargement de la page">
      <Skeleton className="h-[176px] w-full rounded-none sm:h-[236px]" />
      <div className="mx-auto flex w-full max-w-[35rem] flex-col gap-6 px-4">
        <div className="flex flex-col">
          <Skeleton className="-mt-[46px] size-[92px] rounded-[26px] ring-4 ring-bg-page sm:-mt-[52px] sm:size-[104px] sm:rounded-[30px]" />
          <Skeleton className="mt-4 h-9 w-56" />
          <Skeleton className="mt-2 h-5 w-72 max-w-full" />
          <div className="mt-3 flex gap-2">
            <Skeleton className="h-6 w-28 rounded-full" />
            <Skeleton className="h-6 w-36 rounded-full" />
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2">
          <Skeleton className="h-[84px] rounded-xl" />
          <Skeleton className="h-[84px] rounded-xl" />
          <Skeleton className="h-[84px] rounded-xl" />
          <Skeleton className="h-[84px] rounded-xl" />
        </div>
        <Skeleton className="h-12 w-full rounded-full" />
        <Skeleton className="h-44 w-full rounded-xl" />
        <Skeleton className="h-56 w-full rounded-xl" />
      </div>
    </main>
  );
}
