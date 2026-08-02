"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

interface ProgressTrackerProps {
  percent: number;
  label?: string;
  className?: string;
}

export function ProgressTracker({
  percent,
  label = "Module progress",
  className,
}: ProgressTrackerProps) {
  const reduced = useReducedMotion();
  const clamped = Math.min(Math.max(percent, 0), 100);

  return (
    <div className={cn("w-full", className)}>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="text-white/45">{label}</span>
        <span className="tabular-nums text-white/70">{clamped}%</span>
      </div>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-white/5"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        aria-label={label}
      >
        <motion.div
          className="h-full rounded-full bg-[var(--tr-accent)]"
          initial={false}
          animate={{ width: `${clamped}%` }}
          transition={reduced ? { duration: 0 } : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}
