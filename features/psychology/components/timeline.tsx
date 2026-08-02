"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { TIMELINE_CHOICES } from "@/lib/academy/psychology/constants";
import { cn } from "@/lib/utils";
import type { TimelineChoice } from "@/types/psychology";

import { useTimeline } from "../hooks/use-timeline";
import { GlassCard } from "./glass-card";

export function Timeline() {
  const reduced = useReducedMotion();
  const {
    step,
    stepIndex,
    total,
    choice,
    consequence,
    completed,
    selectChoice,
    continueNext,
    reset,
  } = useTimeline();

  if (completed) {
    return (
      <GlassCard glow="violet" className="space-y-4 text-center">
        <h3 className="text-lg font-semibold text-white">Timeline complete</h3>
        <p className="text-sm text-white/60">
          No single choice is always correct. Professionals pre-commit rules so mid-trade emotions
          negotiate with a plan — not a blank page.
        </p>
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none"
        >
          Replay timeline
        </button>
      </GlassCard>
    );
  }

  const progress = ((stepIndex + 1) / total) * 100;

  return (
    <div className="space-y-5">
      <div className="h-1.5 overflow-hidden rounded-full bg-white/5" aria-hidden>
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#A78BFA] to-[#22D3EE]"
          animate={{ width: `${progress}%` }}
          transition={reduced ? { duration: 0 } : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Timeline steps">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-1.5 min-w-8 flex-1 rounded-full",
              i < stepIndex ? "bg-[#A78BFA]" : i === stepIndex ? "bg-[#22D3EE]" : "bg-white/10",
            )}
          />
        ))}
      </div>

      <GlassCard glow="blue" className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] tracking-[0.14em] text-white/40 uppercase">
              Step {stepIndex + 1} / {total}
            </p>
            <h3 className="text-xl font-semibold text-white">{step.title}</h3>
          </div>
          <div className="text-right text-sm">
            <p className="text-white/50">{step.priceLabel}</p>
            <p className="font-medium text-[#22D3EE]">{step.pnlLabel}</p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-white/65">{step.narrative}</p>
        <p className="text-xs text-white/40">Emotional weather: {step.emotionHint}</p>

        <div className="space-y-2">
          <p className="text-sm font-medium text-white/80">What would you do?</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Timeline choices">
            {TIMELINE_CHOICES.filter((c) => step.choices.includes(c.id as TimelineChoice)).map(
              (c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => selectChoice(c.id as TimelineChoice)}
                  className={cn(
                    "rounded-full border px-3.5 py-2 text-sm transition focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none",
                    choice === c.id
                      ? "border-[#A78BFA] bg-[#A78BFA]/20 text-white"
                      : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10",
                  )}
                >
                  {c.label}
                </button>
              ),
            )}
          </div>
        </div>

        {consequence ? (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3 rounded-xl border border-white/8 bg-black/25 p-4"
          >
            <p className="text-[11px] tracking-wide text-[#FACC15]/90 uppercase">
              Trade-offs (not a verdict)
            </p>
            <p className="text-sm leading-relaxed text-white/70">{consequence}</p>
            <button
              type="button"
              onClick={continueNext}
              className="rounded-full bg-[#A78BFA]/90 px-4 py-2 text-sm font-medium text-[#0B0F14] transition hover:bg-[#A78BFA] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              {stepIndex >= total - 1 ? "Finish" : "Continue"}
            </button>
          </motion.div>
        ) : null}
      </GlassCard>
    </div>
  );
}
