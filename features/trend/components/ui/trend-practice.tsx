"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { PRACTICE_ROUND_COUNT } from "../../constants/lessons";
import type { TrendBias } from "../../types";
import { createPracticeSession, scorePractice } from "../../utils/practice-engine";
import { TrendChart } from "../chart/trend-chart";
import { GlowCard } from "./glow-card";

interface TrendPracticeProps {
  onComplete: (score: number, total: number) => void;
}

const OPTIONS: TrendBias[] = ["bullish", "bearish", "range"];

export function TrendPractice({ onComplete }: TrendPracticeProps) {
  const reduced = useReducedMotion();
  const rounds = useMemo(() => createPracticeSession(PRACTICE_ROUND_COUNT), []);
  const [index, setIndex] = useState(0);
  const [labels, setLabels] = useState<TrendBias[]>([]);
  const [done, setDone] = useState(false);

  const round = rounds[index];

  function label(bias: TrendBias) {
    if (!round || done) return;
    const next = [...labels, bias];
    setLabels(next);
    if (index + 1 >= rounds.length) {
      const result = scorePractice(next, rounds);
      setDone(true);
      onComplete(result.correct, result.total);
    } else {
      setIndex((i) => i + 1);
    }
  }

  if (done) {
    const result = scorePractice(labels, rounds);
    return (
      <GlowCard glow="accent" className="text-center">
        <p className="text-[11px] uppercase tracking-[0.12em] text-white/45">Practice complete</p>
        <motion.p
          className="mt-2 text-4xl font-semibold tabular-nums text-white"
          initial={reduced ? false : { scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          {result.percent}%
        </motion.p>
        <p className="mt-1 text-sm text-white/55">
          {result.correct} of {result.total} labeled correctly · saved locally
        </p>
      </GlowCard>
    );
  }

  if (!round) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-white/50">
        <span>
          Chart {index + 1} / {rounds.length}
        </span>
        <span className="tabular-nums">
          {labels.length} answered
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full bg-[var(--tr-accent)]"
          animate={{ width: `${(index / rounds.length) * 100}%` }}
          transition={{ duration: reduced ? 0 : 0.3 }}
        />
      </div>

      <TrendChart
        key={round.id}
        candles={round.candles}
        height={280}
        ariaLabel="Practice chart — label the trend"
      />

      <div className="grid gap-2 sm:grid-cols-3">
        {OPTIONS.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => label(opt)}
            className={cn(
              "rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium capitalize text-white",
              "hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tr-accent)]/40",
            )}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
