"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { fadeScale } from "../../animations/variants";

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
}

export function GlassPanel({ children, className }: GlassPanelProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      variants={fadeScale}
      initial={reduced ? false : "hidden"}
      animate="visible"
      className={cn(
        "rounded-2xl border border-white/8 bg-white/[0.03] p-4 shadow-[0_8px_32px_rgba(0,0,0,0.28)] backdrop-blur-xl",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
