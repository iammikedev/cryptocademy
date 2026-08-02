"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { AnimatedStructureLesson } from "./animated-structure-lesson";
import type { StructureLessonDef } from "../../types/lesson";

interface BosLessonProps {
  lesson: StructureLessonDef;
  onComplete: () => void;
}

/** BOS lesson — glow flash when structure breaks. */
export function BosLesson({ lesson, onComplete }: BosLessonProps) {
  const reduced = useReducedMotion();
  const [glow, setGlow] = useState(false);

  // Pulse glow shortly after mount / when scenario plays into BOS region
  useEffect(() => {
    if (reduced) return;
    const t1 = window.setTimeout(() => setGlow(true), 3200);
    const t2 = window.setTimeout(() => setGlow(false), 5200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [lesson.id, reduced]);

  return (
    <div className="relative">
      <AnimatedStructureLesson
        lesson={lesson}
        onComplete={onComplete}
        effectClassName={cn(
          "transition-shadow duration-500",
          glow && "shadow-[0_0_48px_rgba(96,165,250,0.45)] ring-1 ring-[#60A5FA]/40",
        )}
      />
      {glow && !reduced ? (
        <motion.div
          className="pointer-events-none absolute inset-x-8 top-24 z-20 rounded-2xl border border-[#60A5FA]/50 bg-[#60A5FA]/10 px-4 py-3 text-center backdrop-blur-sm"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
        >
          <p className="text-lg font-semibold tracking-wide text-[#60A5FA]">BOS</p>
          <p className="text-xs text-white/70">Break of Structure — trend continuation</p>
        </motion.div>
      ) : null}
    </div>
  );
}

interface ChochLessonProps {
  lesson: StructureLessonDef;
  onComplete: () => void;
}

/** CHOCH lesson — screen shake + color shift on character change. */
export function ChochLesson({ lesson, onComplete }: ChochLessonProps) {
  const reduced = useReducedMotion();
  const [shake, setShake] = useState(false);
  const [shifted, setShifted] = useState(false);

  useEffect(() => {
    if (reduced) {
      setShifted(true);
      return;
    }
    const t1 = window.setTimeout(() => {
      setShake(true);
      setShifted(true);
    }, 3800);
    const t2 = window.setTimeout(() => setShake(false), 4300);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [lesson.id, reduced]);

  const effect = useMemo(
    () =>
      cn(
        "transition-[filter,box-shadow] duration-700",
        shifted && "hue-rotate-15 saturate-125 shadow-[0_0_40px_rgba(167,139,250,0.35)]",
      ),
    [shifted],
  );

  return (
    <motion.div
      animate={shake && !reduced ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
      transition={{ duration: 0.45 }}
    >
      <AnimatedStructureLesson lesson={lesson} onComplete={onComplete} effectClassName={effect} />
      {shifted ? (
        <div className="mt-2 rounded-2xl border border-[#A78BFA]/30 bg-[#A78BFA]/10 px-4 py-3 text-center">
          <p className="text-lg font-semibold text-[#A78BFA]">CHOCH</p>
          <p className="text-xs text-white/70">Change of Character — prior trend fading</p>
        </div>
      ) : null}
    </motion.div>
  );
}
