"use client";

import { cn } from "@/lib/utils";
import { useTradingStore } from "../stores/trading-store";
import { formatPrice } from "../utils/format";

/** Live price readout beside the canvas (scale labels are canvas-drawn). */
export function PriceScale({ className }: { className?: string }) {
  const price = useTradingStore((s) => s.currentPrice);
  return (
    <div
      className={cn(
        "rounded-lg border border-border/40 bg-card/60 px-2 py-1 font-mono text-xs tabular-nums",
        className,
      )}
      aria-label="Current price"
    >
      {formatPrice(price)}
    </div>
  );
}
