"use client";

import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

export function ScrollIndicator() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="flex flex-col items-center gap-1 text-white/40"
      aria-hidden
      animate={reduced ? { opacity: 0.5 } : { opacity: [0.35, 0.8, 0.35], y: [0, 6, 0] }}
      transition={reduced ? { duration: 0 } : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
    >
      <span className="text-[10px] tracking-[0.14em] uppercase">Scroll</span>
      <ChevronDown className="size-4" />
    </motion.div>
  );
}
