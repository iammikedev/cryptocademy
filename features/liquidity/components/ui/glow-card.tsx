"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glow?: "amber" | "blue" | "green" | "none";
}

const GLOW: Record<NonNullable<GlowCardProps["glow"]>, string> = {
  amber: "shadow-[0_0_40px_rgba(250,204,21,0.12)]",
  blue: "shadow-[0_0_40px_rgba(96,165,250,0.14)]",
  green: "shadow-[0_0_40px_rgba(74,222,128,0.12)]",
  none: "",
};

export function GlowCard({ children, className, glow = "amber" }: GlowCardProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      whileHover={reduced ? undefined : { y: -2 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={cn(
        "rounded-2xl border border-white/8 bg-[#141A22]/85 p-4 backdrop-blur-md",
        GLOW[glow],
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
