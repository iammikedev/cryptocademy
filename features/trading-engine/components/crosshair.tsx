"use client";

import { cn } from "@/lib/utils";
import { useChart } from "../hooks/use-chart";
import { formatPrice } from "../utils/format";

/** Crosshair status readout (lines are canvas-drawn). */
export function Crosshair({ className }: { className?: string }) {
  const { crosshair } = useChart();

  return (
    <div
      className={cn(
        "rounded-lg border border-border/40 bg-card/60 px-2 py-1 font-mono text-[10px] text-muted-foreground",
        className,
      )}
      aria-hidden={!crosshair.visible}
    >
      {crosshair.visible && crosshair.price !== null
        ? `Crosshair · ${formatPrice(crosshair.price)} · #${crosshair.index ?? "—"}`
        : "Crosshair idle"}
    </div>
  );
}
