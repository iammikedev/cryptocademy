"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { generateBuySideSeries } from "../../utils/generate-candles";
import { LiquidityChart } from "../chart/liquidity-chart";
import { FloatingParticles } from "../ui/floating-particles";
import { ContinueButton } from "../ui/continue-button";
import { GlowCard } from "../ui/glow-card";
import { LessonCard } from "../ui/lesson-card";

interface OverviewChapterProps {
  onContinue: () => void;
}

const GOALS = [
  "What liquidity is — and why price needs it",
  "Buy-side vs sell-side pools",
  "Equal highs / lows as magnets",
  "Stop hunts, sweeps, and fake breakouts",
  "How to avoid becoming the liquidity",
] as const;

export function OverviewChapter({ onContinue }: OverviewChapterProps) {
  const reduced = useReducedMotion();
  const candles = generateBuySideSeries().slice(0, 10);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#05070B]">
      <FloatingParticles />
      <div className="pointer-events-none absolute inset-0 opacity-35">
        <LiquidityChart
          candles={candles}
          zones={[
            {
              id: "ov-bsl",
              side: "buy",
              priceHigh: 110.4,
              priceLow: 109.5,
              fromIndex: 5,
              toIndex: 9,
              label: "Liquidity",
              pulse: true,
            },
          ]}
          height={420}
          className="border-0 bg-transparent"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/80 to-[#05070B]/25" />

      <div className="relative z-10 flex flex-col gap-6 p-6 sm:p-10">
        <LessonCard
          eyebrow="Professional Crypto Futures Academy"
          title="Liquidity"
          subtitle="Learn where stops hide — and why price hunts them."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {GOALS.map((goal, i) => (
              <motion.div
                key={goal}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduced ? 0 : 0.08 * i, duration: reduced ? 0 : 0.35 }}
              >
                <GlowCard glow="none" className="border-white/5 bg-white/[0.03] py-3">
                  <p className="text-sm text-white/75">{goal}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </LessonCard>

        <div className="flex flex-wrap items-center gap-3">
          <ContinueButton onClick={onContinue} label="Start lesson" />
          <p className="text-[11px] text-white/30">
            Simulated educational charts — not live market data. Not financial advice.
          </p>
        </div>
      </div>
    </div>
  );
}
