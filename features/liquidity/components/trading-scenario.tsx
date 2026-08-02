"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import type { ScenarioPhase, TradingScenarioSeries } from "../utils/generate-candles";
import { LiquidityChart } from "./chart/liquidity-chart";
import { GlowCard } from "./ui/glow-card";

interface TradingScenarioProps {
  scenario: TradingScenarioSeries;
  className?: string;
}

const PHASES: ScenarioPhase[] = ["before", "during", "after"];

export function TradingScenario({ scenario, className }: TradingScenarioProps) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<ScenarioPhase>("before");

  const candles = scenario[phase];
  const zones = useMemo(
    () => [
      {
        id: `${scenario.id}-zone`,
        side: scenario.zoneSide,
        priceHigh: scenario.zonePriceHigh,
        priceLow: scenario.zonePriceLow,
        fromIndex: Math.max(candles.length - 6, 0),
        toIndex: candles.length - 1,
        label: scenario.zoneSide === "buy" ? "Buy-side LQ" : "Sell-side LQ",
        pulse: phase !== "before",
      },
    ],
    [scenario, candles.length, phase],
  );

  return (
    <GlowCard
      glow={scenario.zoneSide === "buy" ? "amber" : "blue"}
      className={cn("space-y-3", className)}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-medium tracking-[0.08em] text-white/40 uppercase">
            {scenario.symbol} · Simulated
          </p>
          <h3 className="text-base font-semibold text-white">{scenario.title}</h3>
          <p className="mt-0.5 text-xs text-white/50">{scenario.summary}</p>
        </div>
        <div className="flex gap-1" role="tablist" aria-label={`${scenario.title} phases`}>
          {PHASES.map((p) => (
            <Button
              key={p}
              type="button"
              size="sm"
              variant={phase === p ? "default" : "ghost"}
              role="tab"
              aria-selected={phase === p}
              className={cn(
                "rounded-xl capitalize",
                phase === p
                  ? "bg-[#FACC15] text-[#05070B] hover:bg-[#FACC15]/90"
                  : "text-white/60 hover:bg-white/5 hover:text-white",
              )}
              onClick={() => setPhase(p)}
            >
              {p}
            </Button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${scenario.id}-${phase}`}
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: reduced ? 0 : 0.28 }}
        >
          <LiquidityChart
            candles={candles}
            zones={zones}
            height={260}
            activeIndex={candles.length - 1}
            ariaLabel={`${scenario.title} ${phase} phase`}
          />
        </motion.div>
      </AnimatePresence>
    </GlowCard>
  );
}
