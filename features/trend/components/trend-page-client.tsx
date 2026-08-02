"use client";

import dynamic from "next/dynamic";

const TrendAcademy = dynamic(
  () =>
    import("@/features/trend/components/trend-academy").then((mod) => mod.TrendAcademy),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[60vh] items-center justify-center rounded-2xl bg-[#05070B] text-sm text-white/50">
        Loading Trend module…
      </div>
    ),
  },
);

/** Client boundary for charts/localStorage — keeps the route page as an RSC. */
export function TrendPageClient() {
  return <TrendAcademy />;
}
