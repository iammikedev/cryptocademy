"use client";

import dynamic from "next/dynamic";

const RiskManagementAcademy = dynamic(
  () =>
    import("@/features/risk-management/components/risk-management-academy").then(
      (mod) => mod.RiskManagementAcademy,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[60vh] items-center justify-center rounded-2xl bg-[#07090D] text-sm text-white/50">
        Loading Risk Management academy…
      </div>
    ),
  },
);

/** Client boundary for simulations/localStorage — keeps the route page as an RSC. */
export function RiskManagementPageClient() {
  return <RiskManagementAcademy />;
}
