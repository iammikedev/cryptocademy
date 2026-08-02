"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import type { ChartArrowDef } from "../../types";
import type { ChartScale } from "../../utils/chart-scale";

interface AnimatedArrowProps {
  arrow: ChartArrowDef;
  scale: ChartScale;
}

const TONE: Record<NonNullable<ChartArrowDef["tone"]>, string> = {
  bullish: "var(--chart-up)",
  bearish: "var(--chart-down)",
  neutral: "rgba(255,255,255,0.55)",
};

export function AnimatedArrow({ arrow, scale }: AnimatedArrowProps) {
  const reduced = useReducedMotion();
  const x1 = scale.toX(arrow.fromIndex);
  const y1 = scale.toY(arrow.fromPrice);
  const x2 = scale.toX(arrow.toIndex);
  const y2 = scale.toY(arrow.toPrice);
  const color = TONE[arrow.tone ?? "neutral"];
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;

  return (
    <motion.g
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.35 }}
    >
      <motion.path
        d={`M ${x1} ${y1} L ${x2} ${y2}`}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        fill="none"
        initial={reduced ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: reduced ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.polygon
        points="-6,-4 0,0 -6,4"
        fill={color}
        transform={`translate(${x2}, ${y2}) rotate(${angle})`}
        initial={reduced ? false : { opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: reduced ? 0 : 0.35, duration: reduced ? 0 : 0.25 }}
      />
    </motion.g>
  );
}
