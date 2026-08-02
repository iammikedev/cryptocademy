"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { useLiquidityProgressStore } from "../../stores/progress-store";
import { generateEqualLowsSeries } from "../../utils/generate-candles";
import { LiquidityChart } from "../chart/liquidity-chart";
import { CompletionBanner } from "../ui/completion-banner";
import { ContinueButton } from "../ui/continue-button";
import { GlassPanel } from "../ui/glass-panel";
import { LessonCard } from "../ui/lesson-card";

interface EqualLowsChapterProps {
  onContinue: () => void;
}

export function EqualLowsChapter({ onContinue }: EqualLowsChapterProps) {
  const reduced = useReducedMotion();
  const setPracticeScore = useLiquidityProgressStore((s) => s.setPracticeScore);
  const candles = useMemo(() => generateEqualLowsSeries(), []);
  const [attempts, setAttempts] = useState(0);
  const [found, setFound] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  function handleClick(index: number) {
    if (found) return;
    setAttempts((a) => a + 1);
    const low = candles[index]?.low ?? Number.POSITIVE_INFINITY;
    if (index >= 3 && index <= 8 && low <= 103.1) {
      setFound(true);
      setFeedback("Sell-side liquidity rests below the equal lows.");
      setPracticeScore("equal-lows", 100);
      return;
    }
    setFeedback("Look lower — find matching swing lows.");
  }

  return (
    <LessonCard
      eyebrow="Chapter 5"
      title="Equal Lows"
      subtitle="Same interaction — find the sell-side magnet."
      footer={found ? <ContinueButton onClick={onContinue} /> : null}
    >
      <div className="space-y-4">
        <GlassPanel>
          <p className="text-sm font-medium text-[#60A5FA]">Where is liquidity?</p>
          <p className="mt-1 text-sm text-white/55">
            Click near the equal lows. Liquidity pools underneath.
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
                    id: "eql-zone",
                    side: "sell",
                    priceHigh: 103.15,
                    priceLow: 102.6,
                    fromIndex: 3,
                    toIndex: 9,
                    label: "Sell-side below EQL",
                    pulse: true,
                  },
                ]
              : []
          }
          labels={
            found
              ? [
                  { id: "l1", text: "Low", index: 3, price: 102.9, tone: "liquidity" },
                  { id: "l2", text: "Equal", index: 8, price: 102.7, tone: "liquidity" },
                ]
              : []
          }
          ariaLabel="Equal lows practice chart"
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
          <CompletionBanner message="Equal lows = stacked sell-side liquidity below." xp={20} />
        ) : null}
      </div>
    </LessonCard>
  );
}
