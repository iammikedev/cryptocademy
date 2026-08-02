"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { drawLine } from "../../animations/variants";
import type { ChartScale } from "../../utils/chart-scale";

interface AnimatedArrowProps {
  fromIndex: number;
  fromPrice: number;
  toIndex: number;
  toPrice: number;
  scale: ChartScale;
  tone?: "bullish" | "bearish" | "accent" | "neutral";
}

const STROKE: Record<NonNullable<AnimatedArrowProps["tone"]>, string> = {
  bullish: "var(--chart-up)",
  bearish: "var(--chart-down)",
  accent: "var(--tr-accent)",
  neutral: "rgba(255,255,255,0.45)",
};

export function AnimatedArrow({
  fromIndex,
  fromPrice,
  toIndex,
  toPrice,
  scale,
  tone = "accent",
}: AnimatedArrowProps) {
  const reduced = useReducedMotion();
  const x1 = scale.toX(fromIndex);
  const y1 = scale.toY(fromPrice);
  const x2 = scale.toX(toIndex);
  const y2 = scale.toY(toPrice);

  return (
    <motion.line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={STROKE[tone]}
      strokeWidth={2}
      strokeLinecap="round"
      variants={drawLine}
      initial={reduced ? false : "hidden"}
      animate="visible"
    />
  );
}
