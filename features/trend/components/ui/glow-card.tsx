"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

type GlowTone = "none" | "accent" | "bullish" | "bearish";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glow?: GlowTone;
  interactive?: boolean;
  onClick?: () => void;
  selected?: boolean;
  "aria-label"?: string;
}

const GLOW: Record<GlowTone, string> = {
  none: "",
  accent: "shadow-[0_0_28px_rgba(45,212,191,0.12)]",
  bullish: "shadow-[0_0_28px_rgba(74,222,128,0.12)]",
  bearish: "shadow-[0_0_28px_rgba(248,113,113,0.12)]",
};

export function GlowCard({
  children,
  className,
  glow = "none",
  interactive = false,
  onClick,
  selected = false,
  "aria-label": ariaLabel,
}: GlowCardProps) {
  const reduced = useReducedMotion();
  const Comp = interactive || onClick ? motion.button : motion.div;

  return (
    <Comp
      type={interactive || onClick ? "button" : undefined}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={interactive ? selected : undefined}
      whileHover={
        reduced || !interactive
          ? undefined
          : { y: -1, backgroundColor: "rgba(255,255,255,0.05)" }
      }
      className={cn(
        "rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-4 text-left",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tr-accent)]/40",
        GLOW[glow],
        selected && "border-[var(--tr-accent)]/40 bg-[var(--tr-accent)]/10",
        interactive && "cursor-pointer",
        className,
      )}
    >
      {children}
    </Comp>
  );
}
