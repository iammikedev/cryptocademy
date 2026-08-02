"use client";

import { useMemo } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import type {
  ChartArrowDef,
  ChartLabelDef,
  LiquidityCandle,
  LiquidityZoneDef,
  StopLossMarkerDef,
} from "../../types";
import { createChartScale } from "../../utils/chart-scale";
import { AnimatedArrow } from "./animated-arrow";
import { Candlestick } from "./candlestick";
import { LiquidityZone } from "./liquidity-zone";
import { StopLossMarker } from "./stop-loss-marker";

interface LiquidityChartProps {
  candles: readonly LiquidityCandle[];
  zones?: readonly LiquidityZoneDef[];
  stops?: readonly StopLossMarkerDef[];
  labels?: readonly ChartLabelDef[];
  arrows?: readonly ChartArrowDef[];
  /** Reveal candles up to this index (inclusive). */
  visibleCount?: number;
  activeIndex?: number;
  height?: number;
  className?: string;
  onCandleClick?: (index: number) => void;
  interactive?: boolean;
  ariaLabel?: string;
}

const LABEL_TONE: Record<NonNullable<ChartLabelDef["tone"]>, string> = {
  neutral: "rgba(255,255,255,0.7)",
  bullish: "var(--chart-up)",
  bearish: "var(--chart-down)",
  liquidity: "rgba(250, 204, 21, 0.95)",
};

/**
 * Educational SVG liquidity chart — candles, zones, stops, labels, arrows.
 */
export function LiquidityChart({
  candles,
  zones = [],
  stops = [],
  labels = [],
  arrows = [],
  visibleCount,
  activeIndex,
  height = 320,
  className,
  onCandleClick,
  interactive = false,
  ariaLabel = "Educational liquidity candlestick chart",
}: LiquidityChartProps) {
  const reduced = useReducedMotion();
  const width = Math.max(candles.length * 36, 360);
  const count = visibleCount ?? candles.length;
  const shown = candles.slice(0, Math.max(count, 0));

  const scale = useMemo(
    () => createChartScale(candles.length ? candles : shown, width, height),
    [candles, shown, width, height],
  );

  const gridYs = useMemo(() => {
    const steps = 4;
    const out: number[] = [];
    for (let i = 0; i <= steps; i++) {
      const price = scale.minPrice + ((scale.maxPrice - scale.minPrice) * i) / steps;
      out.push(scale.toY(price));
    }
    return out;
  }, [scale]);

  return (
    <div
      className={cn(
        "relative w-full overflow-x-auto rounded-2xl border border-white/5 bg-[#0B1017]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 20% 0%, rgba(96,165,250,0.12), transparent 50%), radial-gradient(ellipse at 80% 100%, rgba(250,204,21,0.08), transparent 45%)",
        }}
      />
      <svg
        role="img"
        aria-label={ariaLabel}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="relative block"
      >
        {gridYs.map((y) => (
          <line
            key={y}
            x1={scale.paddingX}
            x2={width - scale.paddingX}
            y1={y}
            y2={y}
            stroke="rgba(255,255,255,0.04)"
            strokeWidth={1}
          />
        ))}

        {zones.map((zone) => (
          <LiquidityZone key={zone.id} zone={zone} scale={scale} />
        ))}

        {arrows.map((arrow) => (
          <AnimatedArrow key={arrow.id} arrow={arrow} scale={scale} />
        ))}

        {shown.map((candle, index) => {
          const x = scale.toX(index);
          const bodyTop = scale.toY(Math.max(candle.open, candle.close));
          const bodyBottom = scale.toY(Math.min(candle.open, candle.close));
          return (
            <g key={index}>
              <Candlestick
                candle={candle}
                x={x}
                bodyTop={bodyTop}
                bodyBottom={bodyBottom}
                wickTop={scale.toY(candle.high)}
                wickBottom={scale.toY(candle.low)}
                width={scale.candleWidth}
                active={activeIndex === index}
                delay={reduced ? 0 : Math.min(index * 0.035, 0.6)}
              />
              {interactive ? (
                <rect
                  x={x - scale.candleWidth}
                  y={scale.paddingY}
                  width={scale.candleWidth * 2}
                  height={height - scale.paddingY * 2}
                  fill="transparent"
                  className="cursor-pointer"
                  onClick={() => onCandleClick?.(index)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Candle ${index + 1}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onCandleClick?.(index);
                    }
                  }}
                />
              ) : null}
            </g>
          );
        })}

        {stops.map((stop) => (
          <StopLossMarker key={stop.id} marker={stop} scale={scale} />
        ))}

        {labels.map((label) => (
          <motion.text
            key={label.id}
            x={scale.toX(label.index)}
            y={scale.toY(label.price) - 10}
            textAnchor="middle"
            fill={LABEL_TONE[label.tone ?? "neutral"]}
            fontSize={11}
            fontWeight={600}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.3 }}
          >
            {label.text}
          </motion.text>
        ))}
      </svg>
    </div>
  );
}
