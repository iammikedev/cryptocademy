"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { fadeUp } from "../../animations/variants";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionTitle({ eyebrow, title, subtitle, className }: SectionTitleProps) {
  const reduced = useReducedMotion();

  return (
    <motion.header
      variants={fadeUp}
      initial={reduced ? false : "hidden"}
      animate="visible"
      className={cn("space-y-1.5", className)}
    >
      {eyebrow ? (
        <p className="text-[11px] font-medium tracking-[0.1em] text-[var(--tr-accent)]/90 uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{title}</h2>
      {subtitle ? <p className="max-w-2xl text-sm text-white/55">{subtitle}</p> : null}
    </motion.header>
  );
}
