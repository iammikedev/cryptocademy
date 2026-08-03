"use client";

import { cn } from "@/lib/utils";
import { formatPrice, formatVolume } from "../utils/format";
import { useCrosshairStore } from "../stores/crosshair-store";
import { useCandlestickEngine } from "../hooks/use-candlestick-engine";

interface CrosshairTooltipProps {
  className?: string;
}

export function CrosshairTooltip({ className }: CrosshairTooltipProps) {
  const crosshair = useCrosshairStore((s) => s.crosshair);
  const { snapshot } = useCandlestickEngine();

  if (!crosshair.visible || !snapshot) return null;

  const candle = snapshot.candles[crosshair.candleIndex];
  if (!candle) return null;

  const date = new Date(candle.time).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      className={cn(
        "pointer-events-none absolute z-20 min-w-[140px] rounded-lg border border-border/50 bg-[var(--glass-bg-strong)] px-3 py-2 text-xs shadow-[var(--elevation-floating)] backdrop-blur-[var(--glass-blur-strong)]",
        className,
      )}
      style={{
        left: Math.min(crosshair.x + 12, 9999),
        top: Math.max(crosshair.y - 80, 8),
      }}
      aria-hidden
    >
      <p className="font-mono text-[10px] text-muted-foreground">{date}</p>
      <dl className="mt-1 grid grid-cols-2 gap-x-3 gap-y-0.5 font-mono">
        <dt className="text-muted-foreground">O</dt>
        <dd>{formatPrice(candle.open)}</dd>
        <dt className="text-muted-foreground">H</dt>
        <dd>{formatPrice(candle.high)}</dd>
        <dt className="text-muted-foreground">L</dt>
        <dd>{formatPrice(candle.low)}</dd>
        <dt className="text-muted-foreground">C</dt>
        <dd>{formatPrice(candle.close)}</dd>
        <dt className="text-muted-foreground">V</dt>
        <dd>{formatVolume(candle.volume)}</dd>
      </dl>
    </div>
  );
}
