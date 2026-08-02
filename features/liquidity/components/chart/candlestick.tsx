"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import type { LiquidityCandle } from "../../types";

interface CandlestickProps {
  candle: LiquidityCandle;
  x: number;
  bodyTop: number;
  bodyBottom: number;
  wickTop: number;
  wickBottom: number;
  width: number;
  active?: boolean;
  delay?: number;
}

/**
 * Animated SVG candlestick — body + wick with optional active pulse.
 */
export function Candlestick({
  candle,
  x,
  bodyTop,
  bodyBottom,
  wickTop,
  wickBottom,
  width,
  active = false,
  delay = 0,
}: CandlestickProps) {
  const reduced = useReducedMotion();
  const bullish = candle.close >= candle.open;
  const color = bullish ? "var(--chart-up)" : "var(--chart-down)";
  const bodyHeight = Math.max(bodyBottom - bodyTop, 1);
  const half = width / 2;

  return (
    <motion.g
      initial={reduced ? false : { opacity: 0, scaleY: 0.2 }}
      animate={{ opacity: 1, scaleY: 1 }}
      transition={
        reduced
          ? { duration: 0 }
          : { duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }
      }
      style={{ transformOrigin: `${x}px ${(wickTop + wickBottom) / 2}px` }}
    >
      {active ? (
        <motion.circle
          cx={x}
          cy={(bodyTop + bodyBottom) / 2}
          r={width * 1.8}
          fill={color}
          initial={{ opacity: 0.15 }}
          animate={
            reduced
              ? { opacity: 0.2 }
              : { opacity: [0.12, 0.32, 0.12], scale: [1, 1.15, 1] }
          }
          transition={
            reduced ? { duration: 0 } : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
          }
        />
      ) : null}

      <line
        x1={x}
        x2={x}
        y1={wickTop}
        y2={wickBottom}
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <rect
        x={x - half}
        y={bodyTop}
        width={width}
        height={bodyHeight}
        rx={1.5}
        fill={color}
        opacity={0.92}
      />
    </motion.g>
  );
}
