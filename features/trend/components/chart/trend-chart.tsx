"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import type {
  ChartLabel,
  EmaVisibility,
  SwingPoint,
  TrendCandle,
  TrendLineDef,
  ZoneDef,
} from "../../types";
import { createChartScale } from "../../utils/chart-scale";
import { computeEma } from "../../utils/ema";
import { AnimatedArrow } from "../ui/animated-arrow";
import { FloatingTooltip } from "../ui/floating-tooltip";
import { SwingMarker } from "../ui/swing-marker";
import { Candlestick } from "./candlestick";

interface TrendChartProps {
  candles: readonly TrendCandle[];
  swings?: readonly SwingPoint[];
  labels?: readonly ChartLabel[];
  lines?: readonly TrendLineDef[];
  zones?: readonly ZoneDef[];
  ema?: EmaVisibility;
  visibleCount?: number;
  activeIndex?: number;
  height?: number;
  className?: string;
  onCandleHover?: (index: number | null) => void;
  onCandleClick?: (index: number) => void;
  interactive?: boolean;
  ariaLabel?: string;
  showGrid?: boolean;
}

const LABEL_TONE: Record<NonNullable<ChartLabel["tone"]>, string> = {
  neutral: "rgba(255,255,255,0.7)",
  bullish: "var(--chart-up)",
  bearish: "var(--chart-down)",
  accent: "var(--tr-accent)",
};

const LINE_TONE: Record<NonNullable<TrendLineDef["tone"]>, string> = {
  bullish: "var(--chart-up)",
  bearish: "var(--chart-down)",
  neutral: "rgba(255,255,255,0.4)",
  accent: "var(--tr-accent)",
};

const ZONE_FILL: Record<NonNullable<ZoneDef["tone"]>, string> = {
  support: "rgba(74,222,128,0.12)",
  resistance: "rgba(248,113,113,0.12)",
  neutral: "rgba(255,255,255,0.06)",
};

export function TrendChart({
  candles,
  swings = [],
  labels = [],
  lines = [],
  zones = [],
  ema,
  visibleCount,
  activeIndex,
  height = 320,
  className,
  onCandleHover,
  onCandleClick,
  interactive = false,
  ariaLabel = "Educational trend candlestick chart",
  showGrid = true,
}: TrendChartProps) {
  const reduced = useReducedMotion();
  const width = Math.max(candles.length * 34, 360);
  const count = visibleCount ?? candles.length;
  const shown = candles.slice(0, Math.max(count, 0));
  const [tip, setTip] = useState<{ open: boolean; label: string; x: number; y: number }>({
    open: false,
    label: "",
    x: 0,
    y: 0,
  });

  const scale = useMemo(
    () => createChartScale(candles.length ? candles : shown, width, height),
    [candles, shown, width, height],
  );

  const ema20 = useMemo(
    () => (ema?.ema20 ? computeEma(candles, 20) : null),
    [candles, ema?.ema20],
  );
  const ema50 = useMemo(
    () => (ema?.ema50 ? computeEma(candles, 50) : null),
    [candles, ema?.ema50],
  );
  const ema200 = useMemo(
    () => (ema?.ema200 ? computeEma(candles, 200) : null),
    [candles, ema?.ema200],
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

  function emaPath(series: Array<number | null> | null, color: string) {
    if (!series) return null;
    const parts: string[] = [];
    for (let i = 0; i < Math.min(series.length, count); i++) {
      const v = series[i];
      if (v === null || v === undefined) continue;
      const cmd = parts.length === 0 ? "M" : "L";
      parts.push(`${cmd}${scale.toX(i)} ${scale.toY(v)}`);
    }
    if (parts.length < 2) return null;
    return (
      <motion.path
        key={color}
        d={parts.join(" ")}
        fill="none"
        stroke={color}
        strokeWidth={1.75}
        strokeLinecap="round"
        initial={reduced ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.95 }}
        transition={{ duration: reduced ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
      />
    );
  }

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
            "radial-gradient(ellipse at 18% 0%, rgba(45,212,191,0.14), transparent 50%), radial-gradient(ellipse at 82% 100%, rgba(96,165,250,0.08), transparent 45%)",
        }}
      />
      <FloatingTooltip open={tip.open} label={tip.label} x={tip.x} y={tip.y} />
      <svg
        role="img"
        aria-label={ariaLabel}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="relative block"
      >
        {showGrid
          ? gridYs.map((y) => (
              <line
                key={y}
                x1={scale.paddingX}
                x2={width - scale.paddingX}
                y1={y}
                y2={y}
                stroke="rgba(255,255,255,0.04)"
                strokeWidth={1}
              />
            ))
          : null}

        {zones.map((zone) => {
          const x1 = scale.toX(zone.fromIndex) - scale.candleWidth;
          const x2 = scale.toX(zone.toIndex) + scale.candleWidth;
          const y1 = scale.toY(zone.priceHigh);
          const y2 = scale.toY(zone.priceLow);
          return (
            <motion.rect
              key={zone.id}
              x={x1}
              y={y1}
              width={Math.max(x2 - x1, 4)}
              height={Math.max(y2 - y1, 4)}
              fill={ZONE_FILL[zone.tone ?? "neutral"]}
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduced ? 0 : 0.4 }}
            />
          );
        })}

        {lines.map((line) => (
          <AnimatedArrow
            key={line.id}
            fromIndex={line.fromIndex}
            fromPrice={line.fromPrice}
            toIndex={line.toIndex}
            toPrice={line.toPrice}
            scale={scale}
            tone={line.tone}
          />
        ))}

        {emaPath(ema20, "#2DD4BF")}
        {emaPath(ema50, "#60A5FA")}
        {emaPath(ema200, "#A78BFA")}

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
                delay={reduced ? 0 : Math.min(index * 0.03, 0.55)}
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
                  onMouseEnter={() => {
                    onCandleHover?.(index);
                    setTip({
                      open: true,
                      label: `C ${candle.close.toFixed(1)}`,
                      x: x + 8,
                      y: scale.toY(candle.close) - 28,
                    });
                  }}
                  onMouseLeave={() => {
                    onCandleHover?.(null);
                    setTip((t) => ({ ...t, open: false }));
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Candle ${index + 1}, close ${candle.close.toFixed(1)}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") onCandleClick?.(index);
                  }}
                />
              ) : null}
            </g>
          );
        })}

        {swings.map((swing) => (
          <SwingMarker key={swing.id} swing={swing} scale={scale} />
        ))}

        {labels.map((label) => (
          <motion.text
            key={label.id}
            x={scale.toX(label.index)}
            y={scale.toY(label.price)}
            textAnchor="middle"
            fill={LABEL_TONE[label.tone ?? "neutral"]}
            fontSize={11}
            fontWeight={600}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.35 }}
          >
            {label.text}
          </motion.text>
        ))}
      </svg>
      <p className="px-3 pb-2 text-[10px] text-white/25">
        Simulated educational chart — not live market data.
      </p>
    </div>
  );
}
