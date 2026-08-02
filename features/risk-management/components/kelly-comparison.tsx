"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { calculateKelly, formatPercent } from "@/lib/academy/risk/calculations";
import { DEFAULT_KELLY } from "@/lib/academy/risk/constants";

import { AnimatedCard } from "./animated-card";
import { AnimatedNumber } from "./animated-number";
import { AnimatedSection } from "./animated-section";

const FIXED_RISK = 1;

export function KellyComparison() {
  const reduced = useReducedMotion();
  const [winRate, setWinRate] = useState<number>(DEFAULT_KELLY.winRate);
  const [rewardRisk, setRewardRisk] = useState<number>(DEFAULT_KELLY.rewardRisk);

  const kelly = useMemo(
    () => calculateKelly({ winRate, rewardRisk }),
    [winRate, rewardRisk],
  );

  const bars = [
    {
      label: "Full Kelly",
      value: kelly.fullKelly,
      color: "#EF4444",
      note: "Max theoretical growth — brutal drawdowns if edge is misestimated.",
    },
    {
      label: "Half Kelly",
      value: kelly.halfKelly,
      color: "#FACC15",
      note: "Common compromise — still aggressive for futures beginners.",
    },
    {
      label: "Fixed risk",
      value: FIXED_RISK,
      color: "#4ADE80",
      note: "Stable 1% risk. Survivability over mathematical optimality.",
    },
  ] as const;

  const maxBar = Math.max(...bars.map((b) => b.value), 1);

  return (
    <AnimatedSection
      id="kelly"
      eyebrow="Lesson 12"
      title="Kelly Criterion"
      subtitle="Kelly maximizes growth when the edge is known perfectly. Beginners almost never know the edge perfectly."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <AnimatedCard className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-white/70">Win rate</Label>
              <span className="text-sm text-[#4ADE80]">{formatPercent(winRate, 0)}</span>
            </div>
            <Slider
              min={30}
              max={70}
              step={1}
              value={[winRate]}
              onValueChange={(v) => setWinRate(v[0] ?? winRate)}
              aria-label="Kelly win rate"
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-white/70">Reward / risk</Label>
              <span className="text-sm text-[#4ADE80]">1:{rewardRisk.toFixed(1)}</span>
            </div>
            <Slider
              min={1}
              max={5}
              step={0.1}
              value={[rewardRisk]}
              onValueChange={(v) => setRewardRisk(v[0] ?? rewardRisk)}
              aria-label="Kelly reward risk"
            />
          </div>
          <p className="rounded-xl border border-[#EF4444]/25 bg-[#EF4444]/10 px-3 py-2 text-sm text-[#EF4444]">
            Avoid full Kelly as a beginner. Estimation error + leverage turns “optimal” into account
            death.
          </p>
          <p className="text-sm text-white/55">
            Suggested starter risk ≈{" "}
            <AnimatedNumber
              value={kelly.recommended}
              format={(n) => formatPercent(n, 2)}
              className="font-semibold text-[#4ADE80]"
            />{" "}
            of equity (capped near 1%).
          </p>
        </AnimatedCard>

        <div className="space-y-3">
          {bars.map((bar) => (
            <AnimatedCard key={bar.label} className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-white">{bar.label}</p>
                <AnimatedNumber
                  value={bar.value}
                  format={(n) => formatPercent(n, 1)}
                  className="text-sm font-semibold"
                />
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: bar.color }}
                  animate={{ width: `${(bar.value / maxBar) * 100}%` }}
                  transition={
                    reduced ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 18 }
                  }
                />
              </div>
              <p className="text-xs text-white/45">{bar.note}</p>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
