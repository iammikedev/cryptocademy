"use client";

import dynamic from "next/dynamic";

const LiquidityAcademy = dynamic(
  () =>
    import("@/features/liquidity/components/liquidity-academy").then(
      (mod) => mod.LiquidityAcademy,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[60vh] items-center justify-center rounded-2xl bg-[#05070B] text-sm text-white/50">
        Loading Liquidity academy…
      </div>
    ),
  },
);

/** Client boundary for canvas/localStorage — keeps the route page as an RSC. */
export function LiquidityPageClient() {
  return <LiquidityAcademy />;
}
