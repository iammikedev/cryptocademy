"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { useBreathing, type BreathPhase } from "../hooks/use-breathing";
import { GlassCard } from "./glass-card";

const PHASE_COPY: Record<BreathPhase, string> = {
  idle: "Optional focus exercise — not financial advice",
  inhale: "Breathe in",
  hold: "Hold",
  exhale: "Breathe out",
  done: "Session complete",
};

export function BreathingCircle() {
  const reduced = useReducedMotion();
  const { phase, secondsLeft, cycleProgress, running, start, skip, reset } = useBreathing();

  const scale =
    phase === "inhale"
      ? 0.75 + cycleProgress * 0.45
      : phase === "hold"
        ? 1.2
        : phase === "exhale"
          ? 1.2 - cycleProgress * 0.45
          : 0.85;

  return (
    <GlassCard glow="cyan" className="flex flex-col items-center gap-6 py-10">
      <motion.div
        className="relative flex h-48 w-48 items-center justify-center rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10"
        animate={reduced ? { scale: 1 } : { scale }}
        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 80, damping: 18 }}
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="text-center">
          <p className="text-lg font-medium text-white">{PHASE_COPY[phase]}</p>
          <p className="mt-1 text-sm text-white/50">{secondsLeft}s</p>
        </div>
      </motion.div>

      <div className="flex flex-wrap justify-center gap-2">
        {!running && phase !== "done" ? (
          <button
            type="button"
            onClick={start}
            className="rounded-full bg-[#22D3EE] px-4 py-2 text-sm font-semibold text-[#0B0F14] transition hover:bg-[#67E8F9] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            Start 1-minute reset
          </button>
        ) : null}
        {running ? (
          <button
            type="button"
            onClick={skip}
            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none"
          >
            Skip
          </button>
        ) : null}
        {phase === "done" ? (
          <button
            type="button"
            onClick={reset}
            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none"
          >
            Reset
          </button>
        ) : null}
      </div>

      <p className="max-w-md text-center text-xs leading-relaxed text-white/40">
        This is an optional nervous-system reset to support focus before or after trading
        decisions. It is not financial advice and does not improve market edge by itself.
      </p>
    </GlassCard>
  );
}
