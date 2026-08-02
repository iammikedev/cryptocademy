"use client";

import dynamic from "next/dynamic";

const MarketStructureAcademy = dynamic(
  () =>
    import("@/features/market-structure/components/market-structure-academy").then(
      (mod) => mod.MarketStructureAcademy,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[60vh] items-center justify-center rounded-2xl bg-[#05070B] text-sm text-white/50">
        Loading Market Structure academy…
      </div>
    ),
  },
);

/** Client boundary for canvas/localStorage — keeps the route page as an RSC. */
export function MarketStructurePageClient() {
  return <MarketStructureAcademy />;
}
