"use client";

import type { PointerEvent } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import type { SwingPoint } from "../../types";
import type { ChartScale } from "../../utils/chart-scale";

interface SwingMarkerProps {
  swing: SwingPoint;
  scale: ChartScale;
  status?: "neutral" | "correct" | "incorrect" | "pending";
  draggable?: boolean;
  onPointerDown?: (event: PointerEvent) => void;
}

const FILL: Record<NonNullable<SwingMarkerProps["status"]>, string> = {
  neutral: "rgba(255,255,255,0.85)",
  correct: "#4ADE80",
  incorrect: "#F87171",
  pending: "var(--tr-accent)",
};

export function SwingMarker({
  swing,
  scale,
  status = "neutral",
  draggable = false,
  onPointerDown,
}: SwingMarkerProps) {
  const reduced = useReducedMotion();
  const x = scale.toX(swing.index);
  const y = scale.toY(swing.price);
  const color = FILL[status];

  return (
    <motion.g
      initial={reduced ? false : { opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: reduced ? 0 : 0.35 }}
      style={{ cursor: draggable ? "grab" : "default" }}
      onPointerDown={onPointerDown}
    >
      <circle cx={x} cy={y} r={7} fill={color} fillOpacity={0.2} />
      <circle cx={x} cy={y} r={4} fill={color} />
      {swing.label ? (
        <text
          x={x}
          y={swing.kind === "high" ? y - 12 : y + 16}
          textAnchor="middle"
          fill={color}
          fontSize={11}
          fontWeight={600}
        >
          {swing.label}
        </text>
      ) : null}
    </motion.g>
  );
}
