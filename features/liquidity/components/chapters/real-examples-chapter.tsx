"use client";

import { TRADING_SCENARIOS } from "../../utils/generate-candles";
import { TradingScenario } from "../trading-scenario";
import { ContinueButton } from "../ui/continue-button";
import { LessonCard } from "../ui/lesson-card";

interface RealExamplesChapterProps {
  onContinue: () => void;
}

export function RealExamplesChapter({ onContinue }: RealExamplesChapterProps) {
  return (
    <LessonCard
      eyebrow="Chapter 9"
      title="Real Trade Examples"
      subtitle="Before · During · After — simulated educational scenarios."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {TRADING_SCENARIOS.map((scenario) => (
          <TradingScenario key={scenario.id} scenario={scenario} />
        ))}
      </div>
      <p className="mt-3 text-[11px] text-white/35">
        Illustrative patterns only — not live market data or trade recommendations.
      </p>
    </LessonCard>
  );
}
