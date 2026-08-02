"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { formatPercent, formatUsd } from "@/lib/academy/risk/calculations";
import { DRAWDOWN_RISK_PRESETS, STARTING_BALANCE } from "@/lib/academy/risk/constants";
import { equityPathToPolyline, runDrawdownLab } from "@/lib/academy/risk/simulations";
import { cn } from "@/lib/utils";

import { AnimatedCard } from "./animated-card";
import { AnimatedNumber } from "./animated-number";
import { AnimatedSection } from "./animated-section";

export function DrawdownSimulator() {
  const reduced = useReducedMotion();
  const [risk, setRisk] = useState(2);

  const points = useMemo(() => runDrawdownLab(risk, 20), [risk]);
  const equities = points.map((p) => p.equity);
  const polyline = useMemo(() => equityPathToPolyline(equities, 560, 180, 10), [equities]);
  const finalPoint = points[points.length - 1]!;

  return (
    <AnimatedSection
      id="drawdown"
      eyebrow="Lesson 07"
      title="Drawdown Simulator"
      subtitle="Animate twenty consecutive losers. Feel how risk % decides whether you survive or reset."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Risk per trade">
        {DRAWDOWN_RISK_PRESETS.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRisk(r)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition focus-visible:ring-2 focus-visible:ring-[#4ADE80] focus-visible:outline-none",
              risk === r
                ? r >= 5
                  ? "bg-[#EF4444]/25 text-[#EF4444]"
                  : "bg-[#4ADE80]/20 text-[#4ADE80]"
                : "bg-white/5 text-white/55 hover:bg-white/10",
            )}
          >
            Risk {r}%
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <AnimatedCard className="overflow-hidden">
          <svg viewBox="0 0 560 180" className="h-44 w-full" role="img" aria-label="Drawdown equity">
            <motion.polyline
              key={risk}
              fill="none"
              stroke={risk >= 5 ? "#EF4444" : "#FACC15"}
              strokeWidth="2.5"
              points={polyline}
              initial={reduced ? undefined : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduced ? 0 : 1.4 }}
            />
          </svg>
          <div className="mt-2 flex h-10 items-end gap-1 px-2" aria-hidden>
            {points.slice(1).map((p) => (
              <motion.div
                key={`${risk}-${p.trade}`}
                className="flex-1 rounded-t-sm bg-[#EF4444]/60"
                initial={reduced ? { opacity: 1 } : { opacity: 0, scaleY: 0.2 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ delay: p.trade * 0.05 }}
                style={{ height: `${Math.min(100, p.drawdownPercent)}%` }}
              />
            ))}
          </div>
        </AnimatedCard>

        <div className="space-y-3">
          <AnimatedCard glow="red">
            <p className="text-xs text-white/45">Remaining capital</p>
            <AnimatedNumber
              value={finalPoint.equity}
              format={(n) => formatUsd(n)}
              className="text-2xl font-semibold text-white"
            />
            <p className="mt-1 text-sm text-white/50">
              From {formatUsd(STARTING_BALANCE)} after 20 losses at {risk}% risk
            </p>
          </AnimatedCard>
          <AnimatedCard glow="amber">
            <p className="text-xs text-white/45">Total drawdown</p>
            <AnimatedNumber
              value={finalPoint.drawdownPercent}
              format={(n) => formatPercent(n, 1)}
              className="text-2xl font-semibold text-[#FACC15]"
            />
          </AnimatedCard>
        </div>
      </div>
    </AnimatedSection>
  );
}
