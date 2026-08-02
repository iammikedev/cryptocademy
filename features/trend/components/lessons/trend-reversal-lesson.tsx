"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { generateReversalSeries } from "../../utils/generate-trend-candles";
import { TrendChart } from "../chart/trend-chart";
import { ContinueButton } from "../ui/continue-button";
import { TrendCard } from "../ui/trend-card";

interface TrendReversalLessonProps {
  onContinue: () => void;
}

const STEPS = [
  { id: "hh", label: "Higher High", count: 4, copy: "Trend still intact — last HH prints." },
  { id: "lh", label: "Lower High", count: 6, copy: "Failure to make HH. First warning." },
  { id: "break", label: "Break", count: 7, copy: "Prior HL breaks. Structure shifts." },
  {
    id: "cont",
    label: "Continuation",
    count: 10,
    copy: "New LH/LL sequence — bearish continuation after the flip.",
  },
] as const;

export function TrendReversalLesson({ onContinue }: TrendReversalLessonProps) {
  const reduced = useReducedMotion();
  const full = useMemo(() => generateReversalSeries(), []);
  const [step, setStep] = useState(0);
  const active = STEPS[step]!;
  const candles = full.slice(0, active.count);

  return (
    <TrendCard
      eyebrow="Lesson 12"
      title="Trend Reversal"
      subtitle="Watch the transition: HH → LH → break → new trend."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Reversal stages">
        {STEPS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={step === i}
            onClick={() => setStep(i)}
            className={cn(
              "rounded-xl border px-3 py-1.5 text-xs font-medium",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tr-accent)]/40",
              step === i
                ? "border-[var(--tr-accent)]/40 bg-[var(--tr-accent)]/15 text-white"
                : "border-white/10 text-white/50",
            )}
          >
            {s.label}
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
          transition={{ duration: reduced ? 0 : 0.28 }}
        >
          <TrendChart
            candles={candles}
            height={300}
            swings={
              step >= 1
                ? [
                    { id: "hh", index: 3, price: 107.4, kind: "high", label: "HH" },
                    { id: "lh", index: 5, price: 106.6, kind: "high", label: "LH" },
                  ]
                : [{ id: "hh", index: 3, price: 107.4, kind: "high", label: "HH" }]
            }
            lines={
              step >= 2
                ? [
                    {
                      id: "break",
                      fromIndex: 2,
                      fromPrice: 103,
                      toIndex: 6,
                      toPrice: 103,
                      tone: "bearish",
                      dashed: true,
                    },
                  ]
                : []
            }
            ariaLabel="Trend reversal sequence"
          />
          <p className="text-sm text-white/60">{active.copy}</p>
        </motion.div>
      </AnimatePresence>
    </TrendCard>
  );
}
