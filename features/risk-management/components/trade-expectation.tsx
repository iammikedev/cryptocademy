"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import {
  calculateExpectancy,
  formatPercent,
  formatUsd,
} from "@/lib/academy/risk/calculations";
import { DEFAULT_EXPECTANCY } from "@/lib/academy/risk/constants";

import { AnimatedCard } from "./animated-card";
import { AnimatedNumber } from "./animated-number";
import { AnimatedSection } from "./animated-section";

export function TradeExpectation() {
  const reduced = useReducedMotion();
  const [winRate, setWinRate] = useState<number>(DEFAULT_EXPECTANCY.winRate);
  const [averageWin, setAverageWin] = useState<number>(DEFAULT_EXPECTANCY.averageWin);
  const [averageLoss, setAverageLoss] = useState<number>(DEFAULT_EXPECTANCY.averageLoss);
  const [averageRr, setAverageRr] = useState<number>(DEFAULT_EXPECTANCY.averageRr);

  const result = useMemo(
    () =>
      calculateExpectancy({
        winRate,
        averageWin,
        averageLoss,
        averageRr,
      }),
    [winRate, averageWin, averageLoss, averageRr],
  );

  const barWidth = Math.min(100, Math.abs(result.expectancyR) * 35);

  return (
    <AnimatedSection
      id="expectancy"
      eyebrow="Lesson 11"
      title="Trade Expectancy"
      subtitle="Expectancy beats emotions. Edit the inputs — watch whether your edge is mathematically alive."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <AnimatedCard className="space-y-5">
          {(
            [
              {
                label: "Win rate",
                value: winRate,
                set: setWinRate,
                min: 20,
                max: 80,
                step: 1,
                format: (v: number) => formatPercent(v, 0),
              },
              {
                label: "Average win ($)",
                value: averageWin,
                set: setAverageWin,
                min: 20,
                max: 500,
                step: 10,
                format: (v: number) => formatUsd(v),
              },
              {
                label: "Average loss ($)",
                value: averageLoss,
                set: setAverageLoss,
                min: 20,
                max: 500,
                step: 10,
                format: (v: number) => formatUsd(v),
              },
              {
                label: "Average R:R",
                value: averageRr,
                set: setAverageRr,
                min: 0.5,
                max: 5,
                step: 0.1,
                format: (v: number) => `1:${v.toFixed(1)}`,
              },
            ] as const
          ).map((s) => (
            <div key={s.label} className="space-y-2">
              <div className="flex justify-between">
                <Label className="text-white/70">{s.label}</Label>
                <span className="text-sm tabular-nums text-[#4ADE80]">{s.format(s.value)}</span>
              </div>
              <Slider
                min={s.min}
                max={s.max}
                step={s.step}
                value={[s.value]}
                onValueChange={(v) => s.set(v[0] ?? s.value)}
                aria-label={s.label}
              />
            </div>
          ))}
          <p className="text-xs text-white/40">
            E = (Win% × Avg Win) − (Loss% × Avg Loss). E(R) = (Win% × RR) − Loss%.
          </p>
        </AnimatedCard>

        <div className="space-y-3">
          <AnimatedCard glow={result.isPositive ? "green" : "red"} className="space-y-3">
            <p className="text-xs text-white/45">Expectancy per trade</p>
            <AnimatedNumber
              value={result.expectancy}
              format={(n) => formatUsd(n, 2)}
              className={
                result.isPositive
                  ? "text-3xl font-semibold text-[#4ADE80]"
                  : "text-3xl font-semibold text-[#EF4444]"
              }
            />
            <div className="h-3 overflow-hidden rounded-full bg-white/5">
              <motion.div
                className={result.isPositive ? "h-full bg-[#4ADE80]" : "h-full bg-[#EF4444]"}
                animate={{ width: `${barWidth}%` }}
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 18 }}
              />
            </div>
            <p className="text-sm text-white/55">
              R-multiple expectancy{" "}
              <AnimatedNumber
                value={result.expectancyR}
                format={(n) => `${n >= 0 ? "+" : ""}${n.toFixed(2)}R`}
                className="font-semibold text-white"
              />
            </p>
          </AnimatedCard>
          <AnimatedCard glow="blue">
            <p className="text-xs text-white/45">Break-even win rate at this R:R</p>
            <AnimatedNumber
              value={result.breakEvenWinRate}
              format={(n) => formatPercent(n, 1)}
              className="text-2xl font-semibold text-[#3B82F6]"
            />
            <p className="mt-2 text-sm text-white/50">
              Your win rate is {formatPercent(winRate, 0)} —{" "}
              {winRate > result.breakEvenWinRate
                ? "above break-even. Edge is alive if execution holds."
                : "below break-even. Improve R:R or selectivity before sizing up."}
            </p>
          </AnimatedCard>
        </div>
      </div>
    </AnimatedSection>
  );
}
