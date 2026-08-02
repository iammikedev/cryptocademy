"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

import { fadeScale } from "@/features/journal/animations/variants";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function GlassCard({ children, className, hover = true, onClick }: GlassCardProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      variants={fadeScale}
      initial={reduced ? false : "hidden"}
      animate="visible"
      whileHover={hover && !reduced ? { y: -2, transition: { duration: 0.2 } } : undefined}
      onClick={onClick}
      className={cn(
        "rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-5 shadow-[0_8px_32px_rgba(0,0,0,0.28)] backdrop-blur-xl",
        hover && "transition-colors hover:border-white/14 hover:from-white/[0.08]",
        onClick && "cursor-pointer",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
