"use client";

import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import type { LessonTeachBeat } from "../types/lesson";

interface TeachPanelProps {
  title: string;
  subtitle: string;
  beat: LessonTeachBeat | null;
  className?: string;
}

export function TeachPanel({ title, subtitle, beat, className }: TeachPanelProps) {
  const reduced = useReducedMotion();

  return (
    <div
      className={cn(
        "rounded-2xl border border-white/5 bg-[#141A22]/85 p-4 shadow-[0_8px_24px_rgba(0,0,0,0.25)] backdrop-blur-md",
        className,
      )}
    >
      <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{title}</h1>
      <p className="mt-1 text-sm text-white/50">{subtitle}</p>

      <AnimatePresence mode="wait">
        {beat ? (
          <motion.div
            key={beat.headline + beat.atIndex}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reduced ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 rounded-xl border border-[#60A5FA]/20 bg-[#60A5FA]/10 px-3 py-3"
          >
            <p className="text-sm font-semibold text-[#60A5FA]">{beat.headline}</p>
            <p className="mt-1 text-sm text-white/75">{beat.cue}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
