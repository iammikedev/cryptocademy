"use client";

import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

interface FloatingTooltipProps {
  open: boolean;
  label: string;
  x?: number;
  y?: number;
  className?: string;
}

export function FloatingTooltip({ open, label, x = 0, y = 0, className }: FloatingTooltipProps) {
  const reduced = useReducedMotion();

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="tooltip"
          initial={reduced ? false : { opacity: 0, y: 4, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? undefined : { opacity: 0, y: 2 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
          className={cn(
            "pointer-events-none absolute z-30 rounded-lg border border-white/10 bg-[#0B1017]/95 px-2.5 py-1.5 text-xs text-white/85 shadow-lg backdrop-blur",
            className,
          )}
          style={{ left: x, top: y }}
        >
          {label}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
