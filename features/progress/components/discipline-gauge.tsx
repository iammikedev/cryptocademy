"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import type { DisciplineLabel } from "@/features/progress/types/discipline";

interface DisciplineGaugeProps {
  score: number;
  label: DisciplineLabel;
  className?: string;
}

export function DisciplineGauge({ score, label, className }: DisciplineGaugeProps) {
  const reduce = useReducedMotion();
  const clamped = Math.max(0, Math.min(100, score));
  const angle = (clamped / 100) * 180 - 90;
  const color =
    clamped >= 75
      ? "var(--accent)"
      : clamped >= 55
        ? "var(--info)"
        : clamped >= 30
          ? "var(--chart-vwap)"
          : "var(--destructive)";

  return (
    <div className={cn("flex flex-col items-center gap-3", className)} aria-label={`Discipline score ${clamped}`}>
      <div className="relative h-28 w-52">
        <svg viewBox="0 0 200 110" className="h-full w-full" aria-hidden="true">
          <path
            d="M20 100 A80 80 0 0 1 180 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            className="text-muted/40"
            strokeLinecap="round"
          />
          <motion.path
            d="M20 100 A80 80 0 0 1 180 100"
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${(clamped / 100) * 251} 251`}
            initial={false}
            animate={reduce ? undefined : { strokeDasharray: `${(clamped / 100) * 251} 251` }}
            transition={{ type: "spring", stiffness: 80, damping: 18 }}
          />
          <motion.line
            x1="100"
            y1="100"
            x2="100"
            y2="35"
            stroke="currentColor"
            strokeWidth="3"
            className="text-foreground"
            style={{ transformOrigin: "100px 100px" }}
            animate={reduce ? { rotate: angle } : { rotate: angle }}
            transition={{ type: "spring", stiffness: 90, damping: 16 }}
          />
          <circle cx="100" cy="100" r="6" className="fill-foreground" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 text-center">
          <p className="text-3xl font-semibold tabular-nums text-foreground">{clamped}</p>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
        </div>
      </div>
      <p className="max-w-xs text-center text-xs text-muted-foreground">
        Rewards checklist use, stop-losses, R:R &gt; 2, sizing, journaling, and avoiding revenge trades — never PnL.
      </p>
    </div>
  );
}
