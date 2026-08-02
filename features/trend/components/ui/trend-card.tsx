"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { fadeUp } from "../../animations/variants";

interface TrendCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  eyebrow?: string;
}

export function TrendCard({
  title,
  subtitle,
  children,
  footer,
  className,
  eyebrow,
}: TrendCardProps) {
  const reduced = useReducedMotion();

  return (
    <motion.article
      variants={fadeUp}
      initial={reduced ? false : "hidden"}
      animate="visible"
      className={cn("flex flex-col gap-4", className)}
    >
      <header className="space-y-1">
        {eyebrow ? (
          <p className="text-[11px] font-medium tracking-[0.1em] text-[var(--tr-accent)]/90 uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{title}</h2>
        {subtitle ? <p className="max-w-2xl text-sm text-white/55">{subtitle}</p> : null}
      </header>
      <div className="min-w-0">{children}</div>
      {footer ? <footer className="pt-1">{footer}</footer> : null}
    </motion.article>
  );
}
