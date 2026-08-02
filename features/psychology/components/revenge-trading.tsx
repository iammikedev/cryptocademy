"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Heart } from "lucide-react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { usePsychologyStore } from "../stores/psychology-store";
import { GlassCard } from "./glass-card";

type RevengeStage = 0 | 1 | 2 | 3 | 4;

export function RevengeTrading() {
  const reduced = useReducedMotion();
  const [stage, setStage] = useState<RevengeStage>(0);
  const setRevengeCompleted = usePsychologyStore((s) => s.setRevengeCompleted);
  const completeSection = usePsychologyStore((s) => s.completeSection);

  const intensity = Math.min(stage, 3);
  const frozen = stage === 4;

  const resetMindset = () => {
    setStage(0);
    setRevengeCompleted(true);
    completeSection("revenge-trading");
  };

  return (
    <div className="relative">
      <motion.div
        animate={
          reduced || intensity === 0
            ? { x: 0 }
            : { x: [0, -1.5 * intensity, 1.5 * intensity, 0] }
        }
        transition={
          reduced
            ? undefined
            : { duration: 0.18, repeat: frozen ? 0 : Infinity, repeatDelay: 0.8 }
        }
        className={cn("space-y-4", frozen && "pointer-events-none opacity-40 blur-[1px]")}
      >
        <GlassCard glow="red" className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] tracking-[0.14em] text-[#EF4444]/80 uppercase">
                Simulation
              </p>
              <h3 className="text-lg font-semibold text-white">
                {stage === 0 && "First trade"}
                {stage === 1 && "Trade again — elevated"}
                {stage === 2 && "Third attempt — tilted"}
                {stage >= 3 && "Cascade"}
              </h3>
            </div>
            <motion.div
              animate={
                reduced
                  ? undefined
                  : { scale: [1, 1.15 + intensity * 0.08, 1] }
              }
              transition={{ duration: 0.55 - intensity * 0.08, repeat: Infinity }}
              className="flex items-center gap-2 rounded-full border border-[#EF4444]/30 bg-[#EF4444]/10 px-3 py-1.5"
              aria-label={`Heart rate intensity ${intensity}`}
            >
              <Heart className="h-4 w-4 text-[#EF4444]" fill="currentColor" aria-hidden />
              <span className="text-xs font-medium text-[#EF4444]">
                {72 + intensity * 18} bpm
              </span>
            </motion.div>
          </div>

          <p className="text-sm text-white/60">
            {stage === 0 && "You take a planned trade. It stops out. −1R."}
            {stage === 1 && "Urge: get it back. Size feels bigger. Criteria feel looser."}
            {stage === 2 && "Another loss. Buttons feel louder. Patience is gone."}
            {stage >= 3 && "Third loss. The session is bleeding process, not just capital."}
          </p>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={frozen}
              onClick={() => {
                if (stage >= 3) {
                  setStage(4);
                  return;
                }
                setStage((s) => (s + 1) as RevengeStage);
              }}
              className={cn(
                "rounded-full px-4 py-2.5 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none",
                intensity >= 2
                  ? "bg-[#EF4444] text-white shadow-[0_0_24px_rgba(239,68,68,0.45)]"
                  : "bg-white/10 text-white hover:bg-white/15",
              )}
            >
              {stage === 0 ? "Take trade" : "Trade again"}
            </button>
            {stage > 0 ? (
              <span className="self-center text-xs text-[#EF4444]/80">
                Session P&L: −{stage}R (simulated)
              </span>
            ) : null}
          </div>
        </GlassCard>
      </motion.div>

      {frozen ? (
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 z-10 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="revenge-lesson-title"
        >
          <GlassCard glow="amber" className="max-w-md space-y-4 text-center">
            <h3 id="revenge-lesson-title" className="text-lg font-semibold text-white">
              Lesson
            </h3>
            <p className="text-sm leading-relaxed text-white/65">
              Revenge trading often compounds losses by abandoning a tested process. The market
              does not owe a recovery — your rules do.
            </p>
            <button
              type="button"
              onClick={resetMindset}
              className="rounded-full bg-[#4ADE80] px-4 py-2.5 text-sm font-semibold text-[#0B0F14] transition hover:bg-[#6EE7A0] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Reset Mindset
            </button>
          </GlassCard>
        </motion.div>
      ) : null}
    </div>
  );
}
