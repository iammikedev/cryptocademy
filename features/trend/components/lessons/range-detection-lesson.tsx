"use client";

import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";

import type { TrendBias } from "../../types";
import { classifyBiasFromSeed, generateRandomBiasChart } from "../../utils/generate-trend-candles";
import { pickSeed } from "../../utils/rng";
import { TrendChart } from "../chart/trend-chart";
import { ContinueButton } from "../ui/continue-button";
import { GlowCard } from "../ui/glow-card";
import { TrendCard } from "../ui/trend-card";

interface RangeDetectionLessonProps {
  onContinue: () => void;
}

const OPTIONS: Array<{ id: TrendBias; label: string }> = [
  { id: "bullish", label: "Trend · Bullish" },
  { id: "bearish", label: "Trend · Bearish" },
  { id: "range", label: "Range" },
];

export function RangeDetectionLesson({ onContinue }: RangeDetectionLessonProps) {
  const [seed, setSeed] = useState(() => pickSeed());
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [feedback, setFeedback] = useState<string | null>(null);

  const answer = useMemo(() => classifyBiasFromSeed(seed), [seed]);
  const candles = useMemo(() => generateRandomBiasChart(answer, seed), [answer, seed]);

  function choose(bias: TrendBias) {
    const ok = bias === answer;
    setScore((s) => ({ correct: s.correct + (ok ? 1 : 0), total: s.total + 1 }));
    setFeedback(ok ? "Correct — structure matches." : `Miss — this was ${answer}.`);
    window.setTimeout(() => {
      setSeed(pickSeed());
      setFeedback(null);
    }, 700);
  }

  return (
    <TrendCard
      eyebrow="Lesson 05"
      title="Range Detection"
      subtitle="Is price trending or trapped? Decide before the next candle."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <GlowCard className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm text-white/60">Running score</p>
        <p className="text-lg font-semibold tabular-nums text-white">
          {score.correct}
          <span className="text-white/35"> / {score.total}</span>
        </p>
      </GlowCard>

      <TrendChart
        key={seed}
        candles={candles}
        height={280}
        ariaLabel="Identify trend or range"
      />

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => choose(opt.id)}
            className={cn(
              "rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-white",
              "hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tr-accent)]/40",
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {feedback ? (
        <p className="mt-3 text-sm text-white/65" role="status">
          {feedback}
        </p>
      ) : null}
    </TrendCard>
  );
}
