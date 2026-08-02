"use client";

import { Users } from "lucide-react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

interface RetailTraderProps {
  label?: string;
  emotion?: "fomo" | "fear" | "neutral";
  className?: string;
}

const COPY: Record<NonNullable<RetailTraderProps["emotion"]>, string> = {
  fomo: "Chasing the breakout",
  fear: "Stops under support",
  neutral: "Retail positioning",
};

export function RetailTrader({
  label = "Retail",
  emotion = "neutral",
  className,
}: RetailTraderProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-white/75",
        className,
      )}
    >
      <Users className="size-3.5 text-[#F87171]" aria-hidden />
      <div>
        <p className="font-semibold text-white/90">{label}</p>
        <p className="text-white/45">{COPY[emotion]}</p>
      </div>
    </motion.div>
  );
}
