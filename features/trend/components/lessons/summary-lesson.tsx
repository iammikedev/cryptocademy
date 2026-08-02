"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { ContinueButton } from "../ui/continue-button";
import { FloatingParticles } from "../ui/floating-particles";
import { GlowCard } from "../ui/glow-card";
import { TrendCard } from "../ui/trend-card";

interface SummaryLessonProps {
  onComplete: () => void;
}

const CARDS = [
  {
    title: "Never fight the trend",
    copy: "Bias follows higher-timeframe structure — not hope.",
  },
  {
    title: "Trade with probabilities",
    copy: "Alignment raises odds. Conflict lowers them. Size accordingly.",
  },
  {
    title: "Wait for confirmation",
    copy: "Pullback + reclaim beats guessing the exact top or bottom.",
  },
  {
    title: "Protect capital",
    copy: "Trend skill without risk rules is just expensive education.",
  },
] as const;

export function SummaryLesson({ onComplete }: SummaryLessonProps) {
  const reduced = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#05070B] p-6 sm:p-10">
      <FloatingParticles />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(45,212,191,0.16),transparent_55%)]" />

      <div className="relative z-10">
        <TrendCard
          eyebrow="Module complete"
          title="You can read the tape’s direction"
          subtitle="Carry these rules into every chart review."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {CARDS.map((card, i) => (
              <motion.div
                key={card.title}
                initial={reduced ? false : { opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: reduced ? 0 : 0.1 * i,
                  duration: reduced ? 0 : 0.45,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <GlowCard glow="accent" className="h-full">
                  <p className="text-sm font-semibold text-white">{card.title}</p>
                  <p className="mt-1 text-xs text-white/55">{card.copy}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </TrendCard>

        <motion.div
          className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduced ? 0 : 0.55 }}
        >
          <ContinueButton onClick={onComplete} label="Finish module" />
          <p className="text-[11px] text-white/30">
            Educational simulation only — not financial advice.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
