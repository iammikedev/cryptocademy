"use client";

import { cn } from "@/lib/utils";
import { usePlayback } from "../hooks/use-trading-engine";
import { useTradingEngine } from "../hooks/use-trading-engine";
import { formatTimestamp } from "../utils/format";

/** Time readout for the active candle (axis labels are canvas-drawn). */
export function TimeScale({ className }: { className?: string }) {
  const { currentIndex } = usePlayback();
  const { snapshot } = useTradingEngine();
  const candle = snapshot?.market.candles[currentIndex];

  return (
    <div
      className={cn(
        "rounded-lg border border-border/40 bg-card/60 px-2 py-1 font-mono text-xs",
        className,
      )}
      aria-label="Current candle time"
    >
      {candle ? formatTimestamp(candle.time) : "—"}
    </div>
  );
}
