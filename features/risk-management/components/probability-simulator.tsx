"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { formatPercent, formatUsd } from "@/lib/academy/risk/calculations";
import { TRADE_COUNT_PRESETS } from "@/lib/academy/risk/constants";
import { equityPathToPolyline } from "@/lib/academy/risk/simulations";
import { cn } from "@/lib/utils";

import { useRiskSimulation } from "../hooks/use-risk-simulation";
import { AnimatedCard } from "./animated-card";
import { AnimatedNumber } from "./animated-number";
import { AnimatedSection } from "./animated-section";

export function ProbabilitySimulator() {
  const reduced = useReducedMotion();
  const [winRate, setWinRate] = useState(45);
  const [rewardRisk, setRewardRisk] = useState(2);
  const [tradeCount, setTradeCount] = useState(100);
  const { result, pending, reseeds } = useRiskSimulation({
    winRate,
    rewardRisk,
    tradeCount,
    riskPercent: 1,
  });

  const polyline = useMemo(
    () => equityPathToPolyline(result.equityCurve, 560, 200, 10),
    [result.equityCurve],
  );

  return (
    <AnimatedSection
      id="probability"
      eyebrow="Lesson 05"
      title="Probability Simulator"
      subtitle="Monte Carlo paths — every run is different. Feel variance, not a single equity screenshot."
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <AnimatedCard className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-white/70">Win rate</Label>
              <span className="text-sm text-[#4ADE80]">{formatPercent(winRate, 0)}</span>
            </div>
            <Slider
              min={25}
              max={75}
              step={1}
              value={[winRate]}
              onValueChange={(v) => setWinRate(v[0] ?? winRate)}
              aria-label="Win rate"
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-white/70">Risk reward</Label>
              <span className="text-sm text-[#4ADE80]">1:{rewardRisk.toFixed(1)}</span>
            </div>
            <Slider
              min={0.5}
              max={5}
              step={0.1}
              value={[rewardRisk]}
              onValueChange={(v) => setRewardRisk(v[0] ?? rewardRisk)}
              aria-label="Risk reward"
            />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Trade count">
            {TRADE_COUNT_PRESETS.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setTradeCount(n)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm transition focus-visible:ring-2 focus-visible:ring-[#4ADE80] focus-visible:outline-none",
                  tradeCount === n
                    ? "bg-[#3B82F6]/25 text-[#3B82F6]"
                    : "bg-white/5 text-white/55 hover:bg-white/10",
                )}
              >
                {n} trades
              </button>
            ))}
          </div>
          <Button
            type="button"
            onClick={reseeds}
            disabled={pending}
            className="w-full bg-[#4ADE80] text-[#07090D] hover:bg-[#4ADE80]/90"
          >
            Simulate again
          </Button>
          <p className="text-xs text-white/40">
            Educational simulation at 1% risk per trade. Not a forecast.
          </p>
        </AnimatedCard>

        <div className="space-y-3">
          <AnimatedCard className="overflow-hidden">
            <svg viewBox="0 0 560 200" className="h-48 w-full" role="img" aria-label="Equity curve">
              <motion.polyline
                fill="none"
                stroke="#4ADE80"
                strokeWidth="2.5"
                points={polyline}
                initial={reduced ? undefined : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reduced ? 0 : 1.2 }}
              />
            </svg>
          </AnimatedCard>
          <div className="grid gap-3 sm:grid-cols-2">
            <AnimatedCard glow="green">
              <p className="text-xs text-white/45">Wins</p>
              <AnimatedNumber value={result.wins} className="text-2xl font-semibold text-[#4ADE80]" />
            </AnimatedCard>
            <AnimatedCard glow="red">
              <p className="text-xs text-white/45">Losses</p>
              <AnimatedNumber value={result.losses} className="text-2xl font-semibold text-[#EF4444]" />
            </AnimatedCard>
            <AnimatedCard glow="blue">
              <p className="text-xs text-white/45">Final equity</p>
              <AnimatedNumber
                value={result.finalEquity}
                format={(n) => formatUsd(n)}
                className="text-xl font-semibold text-white"
              />
            </AnimatedCard>
            <AnimatedCard glow="amber">
              <p className="text-xs text-white/45">Expected growth</p>
              <AnimatedNumber
                value={result.expectedGrowthPercent}
                format={(n) => formatPercent(n, 1)}
                className={
                  result.expectedGrowthPercent >= 0
                    ? "text-xl font-semibold text-[#4ADE80]"
                    : "text-xl font-semibold text-[#EF4444]"
                }
              />
              <p className="mt-1 text-xs text-white/40">
                Max DD {formatPercent(result.maxDrawdownPercent, 1)}
              </p>
            </AnimatedCard>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
