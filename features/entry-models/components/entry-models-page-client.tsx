"use client";

import dynamic from "next/dynamic";

const EntryModelsAcademy = dynamic(
  () =>
    import("@/features/entry-models/components/entry-models-academy").then(
      (mod) => mod.EntryModelsAcademy,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[60vh] items-center justify-center rounded-2xl bg-[#05070B] text-sm text-white/50">
        Loading Entry Models academy…
      </div>
    ),
  },
);

/** Client boundary for canvas/localStorage — keeps the route page as an RSC. */
export function EntryModelsPageClient() {
  return <EntryModelsAcademy />;
}
