"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import type { AlignmentSlot } from "../../types";

interface TrendAlignmentProps {
  slots: readonly AlignmentSlot[];
  result: string;
  tone?: "positive" | "caution" | "neutral";
  className?: string;
}

const BIAS_COLOR: Record<AlignmentSlot["bias"], string> = {
  bullish: "text-[#4ADE80] bg-[#4ADE80]/12 border-[#4ADE80]/25",
  bearish: "text-[#F87171] bg-[#F87171]/12 border-[#F87171]/25",
  range: "text-[#FACC15] bg-[#FACC15]/12 border-[#FACC15]/25",
  pullback: "text-[#60A5FA] bg-[#60A5FA]/12 border-[#60A5FA]/25",
};

const RESULT_TONE = {
  positive: "border-[#4ADE80]/30 bg-[#4ADE80]/10 text-[#4ADE80]",
  caution: "border-[#FACC15]/30 bg-[#FACC15]/10 text-[#FACC15]",
  neutral: "border-white/10 bg-white/5 text-white/80",
} as const;

export function TrendAlignment({
  slots,
  result,
  tone = "neutral",
  className,
}: TrendAlignmentProps) {
  const reduced = useReducedMotion();

  return (
    <div className={cn("space-y-3", className)}>
      <div className="grid gap-2 sm:grid-cols-2">
        {slots.map((slot, i) => (
          <motion.div
            key={slot.timeframe}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduced ? 0 : i * 0.08, duration: reduced ? 0 : 0.35 }}
            className={cn(
              "rounded-2xl border px-3 py-3",
              BIAS_COLOR[slot.bias],
            )}
          >
            <p className="text-[11px] uppercase tracking-wide opacity-70">{slot.timeframe}</p>
            <p className="mt-1 text-sm font-semibold capitalize">{slot.bias}</p>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={reduced ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: reduced ? 0 : 0.35, duration: reduced ? 0 : 0.4 }}
        className={cn("rounded-2xl border px-4 py-4 text-center", RESULT_TONE[tone])}
        role="status"
      >
        <p className="text-[11px] uppercase tracking-[0.12em] opacity-70">Result</p>
        <p className="mt-1 text-lg font-semibold">{result}</p>
      </motion.div>
    </div>
  );
}
