"use client";

import { useEffect, useMemo } from "react";

import { ChartCanvas } from "@/features/chart";
import { DatasetPicker } from "@/features/replay/components/dataset-picker";
import { ReplayControls } from "@/features/replay/components/replay-controls";
import { useReplayStore } from "@/features/replay/stores/replay-store";
import { EmptyState } from "@/shared/components/empty-state";
import { SimulatedBadge } from "@/shared/components/simulated-badge";

export function ReplayWorkspace() {
  const dataset = useReplayStore((state) => state.dataset);
  const candles = useReplayStore((state) => state.candles);
  const cursorIndex = useReplayStore((state) => state.cursorIndex);
  const reset = useReplayStore((state) => state.reset);

  useEffect(() => () => reset(), [reset]);

  const visibleCandles = useMemo(() => candles.slice(0, cursorIndex + 1), [candles, cursorIndex]);

  return (
    <div className="flex flex-col gap-6">
      <DatasetPicker />

      {!dataset ? (
        <EmptyState
          title="No dataset loaded"
          description="Pick a historical session above to start stepping through it candle by candle."
        />
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-foreground">{dataset.title}</h2>
            <SimulatedBadge />
          </div>
          <ChartCanvas candles={visibleCandles} height={420} />
          <ReplayControls />
        </div>
      )}
    </div>
  );
}
