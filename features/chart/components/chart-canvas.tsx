"use client";

import { useMemo } from "react";

import type { Candle, ChartOverlay } from "@/features/chart/types/candle";
import { cn } from "@/lib/utils";

const OVERLAY_COLOR: Record<ChartOverlay["kind"], string> = {
  fvg: "var(--chart-fvg)",
  "order-block": "var(--chart-ob)",
  liquidity: "var(--chart-liquidity)",
  vwap: "var(--chart-vwap)",
};

interface ChartCanvasProps {
  candles: Candle[];
  height?: number;
  overlays?: ChartOverlay[];
  className?: string;
}

const PADDING_Y = 12;

export function ChartCanvas({ candles, height = 320, overlays = [], className }: ChartCanvasProps) {
  const { width, scaleX, scaleY, candleWidth } = useMemo(() => {
    const chartWidth = Math.max(candles.length * 8, 320);
    const highs = candles.map((c) => c.high);
    const lows = candles.map((c) => c.low);
    const maxPrice = highs.length ? Math.max(...highs) : 1;
    const minPrice = lows.length ? Math.min(...lows) : 0;
    const priceRange = Math.max(maxPrice - minPrice, 1e-6);
    const usableHeight = height - PADDING_Y * 2;
    const firstTime = candles[0]?.time ?? 0;
    const lastTime = candles[candles.length - 1]?.time ?? 1;
    const timeRange = Math.max(lastTime - firstTime, 1);

    const toX = (time: number) => ((time - firstTime) / timeRange) * (chartWidth - 16) + 8;
    const toY = (price: number) => PADDING_Y + usableHeight - ((price - minPrice) / priceRange) * usableHeight;

    return {
      width: chartWidth,
      scaleX: toX,
      scaleY: toY,
      candleWidth: Math.max((chartWidth / Math.max(candles.length, 1)) * 0.6, 2),
    };
  }, [candles, height]);

  if (candles.length === 0) {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-md border border-dashed border-border text-sm text-muted-foreground",
          className,
        )}
        style={{ height }}
      >
        No candle data
      </div>
    );
  }

  return (
    <div className={cn("w-full overflow-x-auto rounded-md border border-border bg-card", className)}>
      <svg
        role="img"
        aria-label="Candlestick price chart"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="block"
      >
        {overlays.map((overlay) => {
          const x1 = scaleX(overlay.startTime);
          const x2 = scaleX(overlay.endTime);
          const y1 = scaleY(overlay.priceHigh);
          const y2 = scaleY(overlay.priceLow);

          return (
            <rect
              key={overlay.id}
              x={Math.min(x1, x2)}
              y={Math.min(y1, y2)}
              width={Math.max(Math.abs(x2 - x1), 1)}
              height={Math.max(Math.abs(y2 - y1), 1)}
              fill={OVERLAY_COLOR[overlay.kind]}
              stroke={OVERLAY_COLOR[overlay.kind]}
              strokeOpacity={0.6}
            />
          );
        })}

        {candles.map((candle) => {
          const isUp = candle.close >= candle.open;
          const x = scaleX(candle.time);
          const color = isUp ? "var(--chart-up)" : "var(--chart-down)";
          const bodyTop = scaleY(Math.max(candle.open, candle.close));
          const bodyBottom = scaleY(Math.min(candle.open, candle.close));
          const bodyHeight = Math.max(bodyBottom - bodyTop, 1);

          return (
            <g key={candle.time}>
              <line
                x1={x}
                x2={x}
                y1={scaleY(candle.high)}
                y2={scaleY(candle.low)}
                stroke={color}
                strokeWidth={1}
              />
              <rect
                x={x - candleWidth / 2}
                y={bodyTop}
                width={candleWidth}
                height={bodyHeight}
                fill={color}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
