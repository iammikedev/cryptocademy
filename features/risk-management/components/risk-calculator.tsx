"use client";

import { useMemo, useState } from "react";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  calculateRiskBudget,
  formatPercent,
  formatUsd,
} from "@/lib/academy/risk/calculations";
import { DEFAULT_RISK_BUDGET } from "@/lib/academy/risk/constants";

import { AnimatedCard } from "./animated-card";
import { AnimatedNumber } from "./animated-number";
import { AnimatedSection } from "./animated-section";

export function RiskCalculator() {
  const [balance, setBalance] = useState<number>(DEFAULT_RISK_BUDGET.balance);
  const [riskPercent, setRiskPercent] = useState<number>(DEFAULT_RISK_BUDGET.riskPercent);
  const [tradesPerDay, setTradesPerDay] = useState<number>(DEFAULT_RISK_BUDGET.tradesPerDay);
  const [maxDailyLoss, setMaxDailyLoss] = useState<number>(DEFAULT_RISK_BUDGET.maxDailyLossPercent);
  const [winRate, setWinRate] = useState<number>(DEFAULT_RISK_BUDGET.winRate);
  const [expectedRr, setExpectedRr] = useState<number>(DEFAULT_RISK_BUDGET.expectedRr);

  const result = useMemo(
    () =>
      calculateRiskBudget({
        balance,
        riskPercent,
        tradesPerDay,
        maxDailyLossPercent: maxDailyLoss,
        winRate,
        expectedRr,
      }),
    [balance, riskPercent, tradesPerDay, maxDailyLoss, winRate, expectedRr],
  );

  const sliders = [
    {
      label: "Balance",
      value: balance,
      set: setBalance,
      min: 1000,
      max: 100000,
      step: 500,
      format: (v: number) => formatUsd(v),
    },
    {
      label: "Risk %",
      value: riskPercent,
      set: setRiskPercent,
      min: 0.25,
      max: 5,
      step: 0.25,
      format: (v: number) => formatPercent(v, 2),
    },
    {
      label: "Trades per day",
      value: tradesPerDay,
      set: setTradesPerDay,
      min: 1,
      max: 10,
      step: 1,
      format: (v: number) => `${v}`,
    },
    {
      label: "Max daily loss %",
      value: maxDailyLoss,
      set: setMaxDailyLoss,
      min: 1,
      max: 10,
      step: 0.5,
      format: (v: number) => formatPercent(v, 1),
    },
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
      label: "Expected R:R",
      value: expectedRr,
      set: setExpectedRr,
      min: 0.5,
      max: 5,
      step: 0.1,
      format: (v: number) => `1:${v.toFixed(1)}`,
    },
  ];

  const outputs = [
    { label: "Maximum daily risk", value: result.maxDailyRisk, color: "text-[#EF4444]" },
    { label: "Weekly risk budget", value: result.weeklyRisk, color: "text-[#FACC15]" },
    { label: "Monthly risk budget", value: result.monthlyRisk, color: "text-[#3B82F6]" },
    { label: "Capital at risk / day", value: result.capitalAtRisk, color: "text-white" },
  ];

  return (
    <AnimatedSection
      id="risk-calculator"
      eyebrow="Lesson 03"
      title="Risk Calculator"
      subtitle="Translate per-trade risk into daily, weekly, and monthly capital exposure — then respect the ceiling."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <AnimatedCard className="space-y-5">
          {sliders.map((s) => {
            const id = s.label.toLowerCase().replace(/\s+/g, "-");
            return (
              <div key={s.label} className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor={id} className="text-white/70">
                    {s.label}
                  </Label>
                  <span className="text-sm tabular-nums text-[#4ADE80]">{s.format(s.value)}</span>
                </div>
                <Slider
                  id={id}
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  value={[s.value]}
                  onValueChange={(v) => s.set(v[0] ?? s.value)}
                  aria-label={s.label}
                />
              </div>
            );
          })}
        </AnimatedCard>

        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            {outputs.map((o) => (
              <AnimatedCard key={o.label} className="space-y-1">
                <p className="text-xs text-white/45">{o.label}</p>
                <AnimatedNumber
                  value={o.value}
                  format={(n) => formatUsd(n)}
                  className={`text-xl font-semibold ${o.color}`}
                />
              </AnimatedCard>
            ))}
          </div>
          <AnimatedCard glow="blue" className="space-y-2">
            <p className="text-xs text-white/45">Discipline check</p>
            <p className="text-sm text-white/70">
              At {formatPercent(riskPercent, 2)} risk, your daily loss cap allows about{" "}
              <span className="font-semibold text-white">{result.maxTradesFromDailyCap}</span>{" "}
              full-risk losers. Expected daily edge ≈{" "}
              <AnimatedNumber
                value={result.expectedDailyEdge}
                format={(n) => formatUsd(n, 0)}
                className={
                  result.expectedDailyEdge >= 0 ? "text-[#4ADE80]" : "text-[#EF4444]"
                }
              />
              .
            </p>
          </AnimatedCard>
        </div>
      </div>
    </AnimatedSection>
  );
}
