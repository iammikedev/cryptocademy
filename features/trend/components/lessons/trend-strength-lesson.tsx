"use client";

import { useEffect, useState } from "react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import type { TrendStrength } from "../../types";
import { ContinueButton } from "../ui/continue-button";
import { GlowCard } from "../ui/glow-card";
import { strengthFromValue, TrendMeter } from "../ui/trend-meter";
import { TrendCard } from "../ui/trend-card";

interface TrendStrengthLessonProps {
  onContinue: () => void;
}

const COPY: Record<TrendStrength, string> = {
  weak: "Shallow impulses, frequent overlap. Treat breakouts as suspect.",
  healthy: "Clean HH/HL or LH/LL with respectful pullbacks. Best training ground.",
  strong: "Wide candles, shallow pullbacks. Trail carefully — don't fade early.",
  exhausted: "Climax extension. Late entries are expensive. Wait for structure shift.",
};

export function TrendStrengthLesson({ onContinue }: TrendStrengthLessonProps) {
  const reduced = useReducedMotion();
  const [value, setValue] = useState(0.42);
  const [manual, setManual] = useState(false);
  const strength = strengthFromValue(value);

  useEffect(() => {
    if (manual || reduced) return;
    const id = window.setInterval(() => {
      setValue((v) => {
        const next = v + 0.01;
        return next > 1 ? 0.08 : next;
      });
    }, 80);
    return () => window.clearInterval(id);
  }, [manual, reduced]);

  return (
    <TrendCard
      eyebrow="Lesson 11"
      title="Trend Strength"
      subtitle="Not all trends deserve the same size. Read the meter."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <TrendMeter
        strength={strength}
        value={value}
        onChange={(s) => {
          setManual(true);
          const map: Record<TrendStrength, number> = {
            weak: 0.15,
            healthy: 0.4,
            strong: 0.65,
            exhausted: 0.9,
          };
          setValue(map[s]);
        }}
      />
      <GlowCard className="mt-4" glow="accent">
        <p className="text-sm font-semibold capitalize text-white">{strength}</p>
        <p className="mt-1 text-sm text-white/60">{COPY[strength]}</p>
      </GlowCard>
      <button
        type="button"
        className="mt-3 text-xs text-white/40 underline-offset-2 hover:underline"
        onClick={() => setManual(false)}
      >
        Resume auto meter
      </button>
    </TrendCard>
  );
}
