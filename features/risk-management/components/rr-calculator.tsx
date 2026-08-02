"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import {
  calculateExpectancy,
  formatPercent,
  formatUsd,
  rrBoxHeights,
} from "@/lib/academy/risk/calculations";
import { RR_PRESETS } from "@/lib/academy/risk/constants";
import { cn } from "@/lib/utils";

import { AnimatedCard } from "./animated-card";
import { AnimatedNumber } from "./animated-number";
import { AnimatedSection } from "./animated-section";

const RISK_UNIT = 100;
const WIN_RATE = 40;

export function RRCalculator() {
  const reduced = useReducedMotion();
  const [ratio, setRatio] = useState(2);
  const heights = useMemo(() => rrBoxHeights(ratio), [ratio]);
  const expectancy = useMemo(
    () =>
      calculateExpectancy({
        winRate: WIN_RATE,
        averageWin: RISK_UNIT * ratio,
        averageLoss: RISK_UNIT,
        averageRr: ratio,
      }),
    [ratio],
  );

  const expectedProfit = WIN_RATE * RISK_UNIT * ratio;
  const expectedLoss = (100 - WIN_RATE) * RISK_UNIT;

  return (
    <AnimatedSection
      id="risk-reward"
      eyebrow="Lesson 04"
      title="Risk Reward Visualizer"
      subtitle="See how reward height changes the math — even a modest win rate can thrive with asymmetric payoffs."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Risk reward presets">
        {RR_PRESETS.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRatio(r)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition focus-visible:ring-2 focus-visible:ring-[#4ADE80] focus-visible:outline-none",
              ratio === r
                ? "bg-[#4ADE80]/20 text-[#4ADE80]"
                : "bg-white/5 text-white/55 hover:bg-white/10",
            )}
          >
            1:{r}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <AnimatedCard className="flex min-h-[280px] items-end justify-center gap-8 py-8">
          <div className="flex w-28 flex-col items-center gap-2">
            <motion.div
              className="w-full rounded-t-2xl bg-[#EF4444]/85"
              animate={{ height: `${Math.max(36, heights.risk * 200)}px` }}
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 16 }}
              aria-hidden
            />
            <p className="text-xs text-white/50">Risk 1R</p>
            <p className="text-sm font-semibold text-[#EF4444]">{formatUsd(RISK_UNIT)}</p>
          </div>
          <div className="flex w-28 flex-col items-center gap-2">
            <motion.div
              className="w-full rounded-t-2xl bg-[#4ADE80]/85"
              animate={{ height: `${Math.max(36, heights.reward * 200)}px` }}
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 16 }}
              aria-hidden
            />
            <p className="text-xs text-white/50">Reward {ratio}R</p>
            <p className="text-sm font-semibold text-[#4ADE80]">
              {formatUsd(RISK_UNIT * ratio)}
            </p>
          </div>
        </AnimatedCard>

        <div className="grid gap-3 sm:grid-cols-2">
          <AnimatedCard glow="green" className="space-y-1">
            <p className="text-xs text-white/45">Expected profit (per 100 trades)</p>
            <AnimatedNumber
              value={expectedProfit}
              format={(n) => formatUsd(n)}
              className="text-xl font-semibold text-[#4ADE80]"
            />
            <p className="text-xs text-white/40">{WIN_RATE} wins × {ratio}R</p>
          </AnimatedCard>
          <AnimatedCard glow="red" className="space-y-1">
            <p className="text-xs text-white/45">Expected loss (per 100 trades)</p>
            <AnimatedNumber
              value={expectedLoss}
              format={(n) => formatUsd(n)}
              className="text-xl font-semibold text-[#EF4444]"
            />
            <p className="text-xs text-white/40">{100 - WIN_RATE} losses × 1R</p>
          </AnimatedCard>
          <AnimatedCard glow="blue" className="space-y-1 sm:col-span-2">
            <p className="text-xs text-white/45">
              Net expectancy at {formatPercent(WIN_RATE, 0)} win rate
            </p>
            <AnimatedNumber
              value={expectancy.expectancy}
              format={(n) => formatUsd(n, 0)}
              className={
                expectancy.isPositive
                  ? "text-2xl font-semibold text-[#4ADE80]"
                  : "text-2xl font-semibold text-[#EF4444]"
              }
            />
            <p className="text-sm text-white/55">
              Break-even win rate ≈ {formatPercent(expectancy.breakEvenWinRate, 0)}. Below that
              line, 1:{ratio} still loses money over time.
            </p>
          </AnimatedCard>
        </div>
      </div>
    </AnimatedSection>
  );
}
