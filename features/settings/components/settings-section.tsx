"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

interface SettingsSectionProps {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  hidden?: boolean;
}

export function SettingsSection({
  id,
  title,
  description,
  children,
  className,
  hidden = false,
}: SettingsSectionProps) {
  const reduced = useReducedMotion();

  if (hidden) return null;

  return (
    <motion.section
      id={id}
      aria-labelledby={`${id}-heading`}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn("scroll-mt-24 space-y-4", className)}
    >
      <header className="space-y-1">
        <h2 id={`${id}-heading`} className="text-lg font-semibold tracking-tight">
          {title}
        </h2>
        {description ? (
          <p className="max-w-2xl text-sm text-muted-foreground text-pretty">{description}</p>
        ) : null}
      </header>
      <div className="flex flex-col gap-4">{children}</div>
    </motion.section>
  );
}
