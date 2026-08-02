"use client";

import type { AlignmentSlot } from "../../types";
import { ContinueButton } from "../ui/continue-button";
import { TrendAlignment } from "../ui/trend-alignment";
import { TrendCard } from "../ui/trend-card";

interface TrendAlignmentLessonProps {
  onContinue: () => void;
}

const SLOTS: AlignmentSlot[] = [
  { timeframe: "daily", bias: "bullish" },
  { timeframe: "4h", bias: "bullish" },
  { timeframe: "1h", bias: "bullish" },
  { timeframe: "15m", bias: "pullback" },
];

export function TrendAlignmentLesson({ onContinue }: TrendAlignmentLessonProps) {
  return (
    <TrendCard
      eyebrow="Lesson 09"
      title="Trend Alignment"
      subtitle="When higher timeframes agree and lower TF pulls back — probability concentrates."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <TrendAlignment
        slots={SLOTS}
        result="High Probability Long"
        tone="positive"
      />
      <p className="mt-4 text-sm text-white/55">
        Alignment is not a guarantee. It is a filter that removes low-quality noise.
      </p>
    </TrendCard>
  );
}
