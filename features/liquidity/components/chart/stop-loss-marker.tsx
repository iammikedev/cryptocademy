"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import type { StopLossMarkerDef } from "../../types";
import type { ChartScale } from "../../utils/chart-scale";

interface StopLossMarkerProps {
  marker: StopLossMarkerDef;
  scale: ChartScale;
}

export function StopLossMarker({ marker, scale }: StopLossMarkerProps) {
  const reduced = useReducedMotion();
  const x = scale.toX(marker.index);
  const y = scale.toY(marker.price);
  const color = marker.triggered
    ? "var(--chart-down)"
    : marker.side === "buy"
      ? "rgba(250, 204, 21, 0.9)"
      : "rgba(96, 165, 250, 0.9)";

  return (
    <motion.g
      initial={reduced ? false : { opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.3 }}
    >
      <line
        x1={x - 10}
        x2={x + 10}
        y1={y}
        y2={y}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <circle cx={x} cy={y} r={3.5} fill={color} />
      {marker.triggered ? (
        <motion.text
          x={x + 12}
          y={y + 4}
          fill={color}
          fontSize={10}
          fontWeight={600}
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          SL hit
        </motion.text>
      ) : (
        <text x={x + 12} y={y + 4} fill={color} fontSize={10} opacity={0.8}>
          SL
        </text>
      )}
    </motion.g>
  );
}
