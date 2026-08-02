"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { fadeScale } from "../animations/variants";

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  glow?: "green" | "red" | "amber" | "blue" | "none";
  asButton?: boolean;
  onClick?: () => void;
  "aria-label"?: string;
}

const GLOW: Record<NonNullable<AnimatedCardProps["glow"]>, string> = {
  green: "shadow-[0_0_36px_rgba(74,222,128,0.12)]",
  red: "shadow-[0_0_36px_rgba(239,68,68,0.14)]",
  amber: "shadow-[0_0_36px_rgba(250,204,21,0.12)]",
  blue: "shadow-[0_0_36px_rgba(59,130,246,0.14)]",
  none: "",
};

export function AnimatedCard({
  children,
  className,
  glow = "green",
  asButton = false,
  onClick,
  "aria-label": ariaLabel,
}: AnimatedCardProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      role={asButton ? "button" : undefined}
      tabIndex={asButton ? 0 : undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      onKeyDown={
        asButton
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
      variants={fadeScale}
      whileHover={reduced ? undefined : { y: -3 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={cn(
        "rounded-2xl border border-white/8 bg-[#10151C]/90 p-5 backdrop-blur-md",
        GLOW[glow],
        asButton &&
          "cursor-pointer focus-visible:ring-2 focus-visible:ring-[#4ADE80] focus-visible:outline-none",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
