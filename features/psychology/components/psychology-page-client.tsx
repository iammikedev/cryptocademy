"use client";

import dynamic from "next/dynamic";

const PsychologyAcademy = dynamic(
  () =>
    import("@/features/psychology/components/psychology-academy").then(
      (mod) => mod.PsychologyAcademy,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[60vh] items-center justify-center rounded-2xl bg-[#07090D] text-sm text-white/50">
        Loading Trading Psychology academy…
      </div>
    ),
  },
);

/** Client boundary for simulations/localStorage — keeps the route page as an RSC. */
export function PsychologyPageClient() {
  return <PsychologyAcademy />;
}
