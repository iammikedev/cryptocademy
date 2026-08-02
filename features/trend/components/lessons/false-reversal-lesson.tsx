"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { generateFakeReversalSeries } from "../../utils/generate-trend-candles";
import { TrendChart } from "../chart/trend-chart";
import { ContinueButton } from "../ui/continue-button";
import { GlowCard } from "../ui/glow-card";
import { TrendCard } from "../ui/trend-card";

interface FalseReversalLessonProps {
  onContinue: () => void;
}

const PHASES = [
  {
    id: "sweep",
    label: "Fake Breakdown",
    count: 8,
    copy: "Price spikes through support — stops trigger. Looks like reversal.",
  },
  {
    id: "liquidity",
    label: "Liquidity Sweep",
    count: 8,
    copy: "The wick is the hunt. Liquidity below the range is collected.",
  },
  {
    id: "recovery",
    label: "Recovery",
    count: 10,
    copy: "Close reclaims structure. Fakeout complete — trend resumes.",
  },
] as const;

export function FalseReversalLesson({ onContinue }: FalseReversalLessonProps) {
  const reduced = useReducedMotion();
  const full = useMemo(() => generateFakeReversalSeries(), []);
  const [phase, setPhase] = useState(0);
  const active = PHASES[phase]!;
  const candles = full.slice(0, active.count);

  return (
    <TrendCard
      eyebrow="Lesson 13"
      title="False Reversal"
      subtitle="Not every break is a break. Learn the sweep → reclaim pattern."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <div className="flex flex-wrap gap-2">
        {PHASES.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPhase(i)}
            className={cn(
              "rounded-xl border px-3 py-1.5 text-xs font-medium",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tr-accent)]/40",
              phase === i
                ? "border-[var(--tr-accent)]/40 bg-[var(--tr-accent)]/15 text-white"
                : "border-white/10 text-white/50",
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          className="mt-4 space-y-3"
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0 }}
        >
          <TrendChart
            candles={candles}
            height={300}
            zones={[
              {
                id: "sup",
                priceHigh: 100.6,
                priceLow: 99.8,
                fromIndex: 0,
                toIndex: Math.max(candles.length - 1, 0),
                tone: "support",
              },
            ]}
            labels={[
              {
                id: "sweep",
                index: 6,
                price: 99.6,
                text: phase < 2 ? "Sweep" : "Reclaimed",
                tone: phase < 2 ? "bearish" : "bullish",
              },
            ]}
            ariaLabel="False reversal liquidity sweep chart"
          />
          <GlowCard glow={phase === 2 ? "bullish" : "bearish"}>
            <p className="text-sm text-white/75">{active.copy}</p>
          </GlowCard>
        </motion.div>
      </AnimatePresence>
    </TrendCard>
  );
}
