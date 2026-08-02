"use client";

import dynamic from "next/dynamic";

import { PageHeader } from "@/components/layout";
import { SkeletonChart } from "@/features/chart";

const ReplayWorkspace = dynamic(
  () => import("@/features/replay/components/replay-workspace").then((mod) => mod.ReplayWorkspace),
  { ssr: false, loading: () => <SkeletonChart height={420} /> },
);

export default function ReplayPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Replay"
        description="Step through historical simulated sessions candle by candle. No future candles are ever revealed early."
      />
      <ReplayWorkspace />
    </div>
  );
}
