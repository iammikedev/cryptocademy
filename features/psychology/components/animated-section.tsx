"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";
import type { PsychologySectionId } from "@/types/psychology";

import { fadeUp } from "../animations/variants";
import { usePsychologyStore } from "../stores/psychology-store";

interface AnimatedSectionProps {
  id: PsychologySectionId;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  markCompleteOnView?: boolean;
}

export function AnimatedSection({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className,
  markCompleteOnView = true,
}: AnimatedSectionProps) {
  const reduced = useReducedMotion();
  const completeSection = usePsychologyStore((s) => s.completeSection);

  return (
    <motion.section
      id={id}
      aria-labelledby={`${id}-title`}
      variants={fadeUp}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      onViewportEnter={() => {
        if (markCompleteOnView) completeSection(id);
      }}
      className={cn("scroll-mt-24 space-y-6 py-10 sm:py-14", className)}
    >
      <header className="max-w-3xl space-y-2">
        {eyebrow ? (
          <p className="text-[11px] font-medium tracking-[0.14em] text-[#A78BFA]/90 uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h2
          id={`${id}-title`}
          className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
        >
          {title}
        </h2>
        {subtitle ? (
          <p className="text-sm leading-relaxed text-white/55 sm:text-base">{subtitle}</p>
        ) : null}
      </header>
      {children}
    </motion.section>
  );
}
