"use client";

import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import type { TimeframeId } from "../../types";

interface TrendTimelineProps {
  active: TimeframeId;
  onSelect: (tf: TimeframeId) => void;
  className?: string;
}

const STEPS: Array<{ id: TimeframeId; label: string; purpose: string }> = [
  { id: "daily", label: "Daily", purpose: "Bias filter" },
  { id: "4h", label: "4H", purpose: "Structure" },
  { id: "1h", label: "1H", purpose: "Pullback" },
  { id: "15m", label: "15M", purpose: "Trigger only" },
];

export function TrendTimeline({ active, onSelect, className }: TrendTimelineProps) {
  const reduced = useReducedMotion();

  return (
    <ol className={cn("flex flex-col items-stretch gap-2", className)} aria-label="Timeframe flow">
      {STEPS.map((step, index) => {
        const isActive = step.id === active;
        return (
          <li key={step.id} className="flex flex-col items-center">
            <motion.button
              type="button"
              onClick={() => onSelect(step.id)}
              aria-current={isActive ? "step" : undefined}
              whileHover={reduced ? undefined : { scale: 1.02 }}
              className={cn(
                "w-full rounded-2xl border px-4 py-3 text-left transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tr-accent)]/40",
                isActive
                  ? "border-[var(--tr-accent)]/40 bg-[var(--tr-accent)]/12"
                  : "border-white/5 bg-white/[0.03] hover:bg-white/[0.05]",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-white">{step.label}</span>
                <span className="text-[11px] text-white/40">{step.purpose}</span>
              </div>
            </motion.button>
            {index < STEPS.length - 1 ? (
              <ChevronDown
                className={cn(
                  "my-1 size-4",
                  isActive ? "text-[var(--tr-accent)]" : "text-white/25",
                )}
                aria-hidden
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
