"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import type { LiquidityZoneDef } from "../../types";
import type { ChartScale } from "../../utils/chart-scale";

interface LiquidityZoneProps {
  zone: LiquidityZoneDef;
  scale: ChartScale;
  visible?: boolean;
}

export function LiquidityZone({ zone, scale, visible = true }: LiquidityZoneProps) {
  const reduced = useReducedMotion();
  if (!visible) return null;

  const x1 = scale.toX(zone.fromIndex) - scale.candleWidth / 2;
  const x2 = scale.toX(zone.toIndex) + scale.candleWidth / 2;
  const y1 = scale.toY(zone.priceHigh);
  const y2 = scale.toY(zone.priceLow);
  const width = Math.max(x2 - x1, 4);
  const height = Math.max(y2 - y1, 6);
  const fill =
    zone.side === "buy" ? "rgba(250, 204, 21, 0.18)" : "rgba(96, 165, 250, 0.18)";
  const stroke =
    zone.side === "buy" ? "rgba(250, 204, 21, 0.65)" : "rgba(96, 165, 250, 0.65)";

  return (
    <motion.g
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.4 }}
    >
      <motion.rect
        x={x1}
        y={Math.min(y1, y2)}
        width={width}
        height={height}
        rx={4}
        fill={fill}
        stroke={stroke}
        strokeWidth={1}
        strokeDasharray="4 3"
        animate={
          zone.pulse && !reduced
            ? { opacity: [0.55, 1, 0.55] }
            : { opacity: 1 }
        }
        transition={
          zone.pulse && !reduced
            ? { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0 }
        }
      />
      {zone.label ? (
        <text
          x={x1 + 6}
          y={Math.min(y1, y2) - 6}
          fill={stroke}
          fontSize={11}
          fontWeight={600}
        >
          {zone.label}
        </text>
      ) : null}
    </motion.g>
  );
}
