"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

interface SettingsCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  highlight?: boolean;
  id?: string;
  actions?: ReactNode;
}

export function SettingsCard({
  title,
  description,
  children,
  className,
  highlight = false,
  id,
  actions,
}: SettingsCardProps) {
  const reduced = useReducedMotion();

  return (
    <motion.section
      id={id}
      layout={!reduced}
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, y: -6 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "rounded-2xl border border-border/50 bg-card/50 p-5 shadow-[var(--elevation-glass)] backdrop-blur-xl",
        "data-[glass=false]:bg-card data-[glass=false]:shadow-sm data-[glass=false]:backdrop-blur-none",
        highlight && "ring-1 ring-accent/40",
        className,
      )}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h3 className="text-sm font-semibold tracking-tight text-foreground">{title}</h3>
          {description ? (
            <p className="text-sm text-muted-foreground text-pretty">{description}</p>
          ) : null}
        </div>
        {actions}
      </div>
      <div className="flex flex-col gap-1">{children}</div>
    </motion.section>
  );
}
