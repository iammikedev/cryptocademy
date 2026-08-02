"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { fadeScale } from "../animations/variants";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glow?: "green" | "red" | "amber" | "blue" | "violet" | "cyan" | "none";
}

const GLOW: Record<NonNullable<GlassCardProps["glow"]>, string> = {
  green: "shadow-[0_0_36px_rgba(74,222,128,0.12)]",
  red: "shadow-[0_0_36px_rgba(239,68,68,0.14)]",
  amber: "shadow-[0_0_36px_rgba(250,204,21,0.12)]",
  blue: "shadow-[0_0_36px_rgba(59,130,246,0.14)]",
  violet: "shadow-[0_0_36px_rgba(167,139,250,0.14)]",
  cyan: "shadow-[0_0_36px_rgba(34,211,238,0.14)]",
  none: "",
};

export function GlassCard({ children, className, glow = "violet" }: GlassCardProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      variants={fadeScale}
      whileHover={reduced ? undefined : { y: -2 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={cn(
        "rounded-2xl border border-white/8 bg-[#10151C]/90 p-5 backdrop-blur-md",
        GLOW[glow],
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
