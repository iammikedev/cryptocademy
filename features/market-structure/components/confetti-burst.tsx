"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

const COLORS = ["#4ADE80", "#60A5FA", "#FACC15", "#A78BFA", "#F87171"];

/** Lightweight confetti burst for quiz pass — transform/opacity only. */
export function ConfettiBurst() {
  const reduced = useReducedMotion();
  if (reduced) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: 28 }, (_, i) => {
        const left = (i * 37) % 100;
        const delay = (i % 7) * 0.05;
        const color = COLORS[i % COLORS.length]!;
        return (
          <motion.span
            key={i}
            className="absolute top-0 size-2 rounded-sm"
            style={{ left: `${left}%`, backgroundColor: color }}
            initial={{ y: -10, opacity: 1, rotate: 0 }}
            animate={{ y: 220, opacity: 0, rotate: 180 + i * 20 }}
            transition={{ duration: 1.2 + (i % 5) * 0.1, delay, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}
