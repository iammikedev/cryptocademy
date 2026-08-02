"use client";

import { cn } from "@/lib/utils";
import { useChart } from "../hooks/use-chart";
import { formatPrice, formatTimestamp, formatVolume } from "../utils/format";

interface ChartTooltipProps {
  className?: string;
}

export function ChartTooltip({ className }: ChartTooltipProps) {
  const { crosshair, series } = useChart();
  if (!crosshair.visible || crosshair.index === null) return null;

  const candle = series[crosshair.index];
  if (!candle) return null;

  const change = candle.close - candle.open;
  const changePct = candle.open !== 0 ? (change / candle.open) * 100 : 0;

  return (
    <div
      className={cn(
        "pointer-events-none absolute top-3 left-3 z-10 min-w-44 rounded-lg border border-border/50 bg-[var(--tooltip)] px-3 py-2 text-[var(--tooltip-foreground)] shadow-[var(--elevation-medium)]",
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <p className="text-[10px] uppercase tracking-wide opacity-70">{formatTimestamp(candle.time)}</p>
      <dl className="mt-1 grid grid-cols-2 gap-x-3 gap-y-0.5 font-mono text-xs">
        <div>
          <dt className="opacity-60">O</dt>
          <dd>{formatPrice(candle.open)}</dd>
        </div>
        <div>
          <dt className="opacity-60">H</dt>
          <dd>{formatPrice(candle.high)}</dd>
        </div>
        <div>
          <dt className="opacity-60">L</dt>
          <dd>{formatPrice(candle.low)}</dd>
        </div>
        <div>
          <dt className="opacity-60">C</dt>
          <dd>{formatPrice(candle.close)}</dd>
        </div>
        <div className="col-span-2 flex justify-between pt-1">
          <span className={change >= 0 ? "text-[var(--chart-up)]" : "text-[var(--chart-down)]"}>
            {change >= 0 ? "+" : ""}
            {changePct.toFixed(2)}%
          </span>
          <span className="opacity-70">Vol {formatVolume(candle.volume)}</span>
        </div>
      </dl>
    </div>
  );
}
