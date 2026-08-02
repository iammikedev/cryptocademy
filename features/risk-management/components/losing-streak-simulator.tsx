"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { formatPercent } from "@/lib/academy/risk/calculations";
import { runLosingStreakLab } from "@/lib/academy/risk/simulations";

import { AnimatedCard } from "./animated-card";
import { AnimatedNumber } from "./animated-number";
import { AnimatedSection } from "./animated-section";

export function LosingStreakSimulator() {
  const reduced = useReducedMotion();
  const [winRate, setWinRate] = useState(55);
  const [seed, setSeed] = useState(91);

  const stats = useMemo(() => runLosingStreakLab(winRate, seed), [winRate, seed]);
  const bars = stats.sampleStreaks.slice(0, 24);

  return (
    <AnimatedSection
      id="losing-streak"
      eyebrow="Lesson 06"
      title="Losing Streak Simulator"
      subtitle="Even profitable traders lose in streaks. Size positions for the sequence you haven't seen yet."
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
              onValueChange={(v) => {
                setWinRate(v[0] ?? winRate);
                setSeed((s) => s + 1);
              }}
              aria-label="Win rate for streak simulation"
            />
          </div>
          <p className="rounded-xl border border-[#FACC15]/20 bg-[#FACC15]/8 px-3 py-2 text-sm text-[#FACC15]">
            Even at {formatPercent(winRate, 0)} wins, sample runs still produced streaks up to{" "}
            <strong>{stats.sampleMaxStreak}</strong> losses.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-white/45">P(≥5 losses)</p>
              <AnimatedNumber
                value={stats.pStreak5}
                format={(n) => formatPercent(n, 0)}
                className="text-lg font-semibold text-white"
              />
            </div>
            <div>
              <p className="text-xs text-white/45">P(≥7 losses)</p>
              <AnimatedNumber
                value={stats.pStreak7}
                format={(n) => formatPercent(n, 0)}
                className="text-lg font-semibold text-white"
              />
            </div>
            <div>
              <p className="text-xs text-white/45">P(≥10 losses)</p>
              <AnimatedNumber
                value={stats.pStreak10}
                format={(n) => formatPercent(n, 0)}
                className="text-lg font-semibold text-[#EF4444]"
              />
            </div>
            <div>
              <p className="text-xs text-white/45">Expected streak length</p>
              <AnimatedNumber
                value={stats.expectedStreak}
                format={(n) => n.toFixed(2)}
                className="text-lg font-semibold text-[#3B82F6]"
              />
            </div>
          </div>
        </AnimatedCard>

        <AnimatedCard glow="amber" className="space-y-3">
          <p className="text-xs text-white/45">Sample max streak per 100-trade run</p>
          <div className="flex h-44 items-end gap-1" aria-hidden>
            {bars.map((streak, i) => (
              <motion.div
                key={`${seed}-${i}`}
                className="flex-1 rounded-t-sm bg-[#EF4444]/75"
                initial={reduced ? { height: streak * 12 } : { height: 4 }}
                animate={{ height: Math.max(6, streak * 12) }}
                transition={{ delay: i * 0.02, duration: 0.35 }}
                title={`${streak} losses`}
              />
            ))}
          </div>
          <p className="text-sm text-white/55">
            Surviving a 7–10 loss streak at 1% risk is uncomfortable. At 5–10% risk it can end the
            account.
          </p>
        </AnimatedCard>
      </div>
    </AnimatedSection>
  );
}
