"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import type { TrendStrength } from "../../types";

interface TrendMeterProps {
  strength: TrendStrength;
  value: number;
  className?: string;
  onChange?: (strength: TrendStrength) => void;
}

const LEVELS: Array<{ id: TrendStrength; label: string; min: number; color: string }> = [
  { id: "weak", label: "Weak", min: 0, color: "#FACC15" },
  { id: "healthy", label: "Healthy", min: 0.28, color: "#4ADE80" },
  { id: "strong", label: "Strong", min: 0.55, color: "#2DD4BF" },
  { id: "exhausted", label: "Exhausted", min: 0.8, color: "#F87171" },
];

export function strengthFromValue(value: number): TrendStrength {
  if (value >= 0.8) return "exhausted";
  if (value >= 0.55) return "strong";
  if (value >= 0.28) return "healthy";
  return "weak";
}

export function TrendMeter({ strength, value, className, onChange }: TrendMeterProps) {
  const reduced = useReducedMotion();
  const clamped = Math.min(Math.max(value, 0), 1);
  const active = LEVELS.find((l) => l.id === strength) ?? LEVELS[0]!;

  return (
    <div className={cn("space-y-4", className)}>
      <div
        className="relative h-3 overflow-hidden rounded-full bg-white/5"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(clamped * 100)}
        aria-label="Trend strength"
      >
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ background: active.color }}
          initial={false}
          animate={{ width: `${clamped * 100}%` }}
          transition={reduced ? { duration: 0 } : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {LEVELS.map((level) => {
          const selected = level.id === strength;
          return (
            <button
              key={level.id}
              type="button"
              onClick={() => onChange?.(level.id)}
              className={cn(
                "rounded-xl border px-3 py-2 text-left text-xs transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tr-accent)]/40",
                selected
                  ? "border-white/20 bg-white/10 text-white"
                  : "border-white/5 bg-white/[0.02] text-white/50 hover:text-white/75",
              )}
              aria-pressed={selected}
            >
              <span
                className="mb-1 block size-2 rounded-full"
                style={{ background: level.color }}
                aria-hidden
              />
              {level.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
