"use client";

import { motion } from "motion/react";
import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { ChartStage } from "../chart-stage";
import type { StructureLessonDef } from "../../types/lesson";

interface IntroLessonProps {
  lesson: StructureLessonDef;
  onStart: () => void;
}

export function IntroLesson({ lesson, onStart }: IntroLessonProps) {
  const reduced = useReducedMotion();
  const scenario = useMemo(() => lesson.createScenario(), [lesson]);

  return (
    <div className="relative flex min-h-[70vh] flex-col overflow-hidden rounded-2xl border border-white/5 bg-[#05070B]">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <ChartStage scenario={scenario} height={560} showToolbar={false} autoPlay className="h-full" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/75 to-[#05070B]/30" />

      <div className="relative z-10 flex flex-1 flex-col items-start justify-end gap-4 p-8 sm:p-12">
        <motion.p
          className="text-xs font-medium tracking-[0.14em] text-[#60A5FA] uppercase"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.5 }}
        >
          Professional Crypto Futures Academy
        </motion.p>
        <motion.h1
          className="max-w-xl text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : 0.08 }}
        >
          Market Structure
        </motion.h1>
        <motion.p
          className="max-w-md text-base text-white/60 sm:text-lg"
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.16 }}
        >
          Learn how professionals read price.
        </motion.p>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : 0.24 }}
        >
          <Button
            type="button"
            size="lg"
            className="pointer-events-auto rounded-2xl bg-[#4ADE80] px-8 text-[#05070B] hover:bg-[#4ADE80]/90"
            onClick={onStart}
          >
            Start Lesson
          </Button>
        </motion.div>
        <p className="text-[11px] text-white/30">
          Simulated educational charts — not live market data. Not financial advice.
        </p>
      </div>
    </div>
  );
}
