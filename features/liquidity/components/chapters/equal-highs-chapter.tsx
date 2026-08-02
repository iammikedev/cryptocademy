"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { useLiquidityProgressStore } from "../../stores/progress-store";
import { generateEqualHighsSeries } from "../../utils/generate-candles";
import { LiquidityChart } from "../chart/liquidity-chart";
import { CompletionBanner } from "../ui/completion-banner";
import { ContinueButton } from "../ui/continue-button";
import { GlassPanel } from "../ui/glass-panel";
import { LessonCard } from "../ui/lesson-card";

interface EqualHighsChapterProps {
  onContinue: () => void;
}

/** Candle indices that form the equal-high liquidity pool. */
const TARGET_INDICES = new Set([4, 8]);

export function EqualHighsChapter({ onContinue }: EqualHighsChapterProps) {
  const reduced = useReducedMotion();
  const setPracticeScore = useLiquidityProgressStore((s) => s.setPracticeScore);
  const candles = useMemo(() => generateEqualHighsSeries(), []);
  const [attempts, setAttempts] = useState(0);
  const [found, setFound] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  function handleClick(index: number) {
    if (found) return;
    setAttempts((a) => a + 1);
    if (TARGET_INDICES.has(index) || (index >= 4 && index <= 8 && candles[index]!.high >= 104.9)) {
      setFound(true);
      setFeedback("Buy-side liquidity sits above the equal highs.");
      setPracticeScore("equal-highs", 100);
      return;
    }
    setFeedback("Not quite — look for two highs at nearly the same price.");
  }

  return (
    <LessonCard
      eyebrow="Chapter 4"
      title="Equal Highs"
      subtitle='Click the chart: Where is the liquidity?'
      footer={found ? <ContinueButton onClick={onContinue} /> : null}
    >
      <div className="space-y-4">
        <GlassPanel>
          <p className="text-sm font-medium text-[#FACC15]">Where is liquidity?</p>
          <p className="mt-1 text-sm text-white/55">
            Tap the candles near the matching highs. Liquidity pools above them.
          </p>
        </GlassPanel>

        <LiquidityChart
          candles={candles}
          interactive
          onCandleClick={handleClick}
          height={320}
          zones={
            found
              ? [
                  {
                    id: "eqh-zone",
                    side: "buy",
                    priceHigh: 105.2,
                    priceLow: 104.85,
                    fromIndex: 4,
                    toIndex: 9,
                    label: "Buy-side above EQH",
                    pulse: true,
                  },
                ]
              : []
          }
          labels={
            found
              ? [
                  { id: "h1", text: "High", index: 4, price: 105, tone: "liquidity" },
                  { id: "h2", text: "Equal", index: 8, price: 105.05, tone: "liquidity" },
                ]
              : []
          }
          ariaLabel="Equal highs practice chart"
        />

        <AnimatePresence mode="wait">
          {feedback ? (
            <motion.p
              key={feedback}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={found ? "text-sm text-[#4ADE80]" : "text-sm text-white/55"}
            >
              {feedback}
              {!found ? ` · Attempts ${attempts}` : null}
            </motion.p>
          ) : null}
        </AnimatePresence>

        {found ? (
          <CompletionBanner message="Equal highs = stacked buy-side liquidity overhead." xp={20} />
        ) : null}
      </div>
    </LessonCard>
  );
}
