"use client";

import type { AlignmentSlot } from "../../types";
import { ContinueButton } from "../ui/continue-button";
import { GlowCard } from "../ui/glow-card";
import { TrendAlignment } from "../ui/trend-alignment";
import { TrendCard } from "../ui/trend-card";

interface TrendConflictLessonProps {
  onContinue: () => void;
}

const SLOTS: AlignmentSlot[] = [
  { timeframe: "daily", bias: "bullish" },
  { timeframe: "4h", bias: "bearish" },
  { timeframe: "1h", bias: "bullish" },
  { timeframe: "15m", bias: "bearish" },
];

export function TrendConflictLesson({ onContinue }: TrendConflictLessonProps) {
  return (
    <TrendCard
      eyebrow="Lesson 10"
      title="Trend Conflict"
      subtitle="Mixed timeframes are a signal to wait — not to invent conviction."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <TrendAlignment slots={SLOTS} result="Stand Aside · Patience" tone="caution" />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <GlowCard>
          <p className="text-sm font-semibold text-white">Why patience</p>
          <p className="mt-1 text-xs text-white/55">
            Fighting a conflicting stack means paying for noise. Let 4H resolve Daily first.
          </p>
        </GlowCard>
        <GlowCard>
          <p className="text-sm font-semibold text-white">What to watch</p>
          <p className="mt-1 text-xs text-white/55">
            Wait for 4H to reclaim bullish structure — or flip Daily bias. Until then: no force.
          </p>
        </GlowCard>
      </div>
    </TrendCard>
  );
}
