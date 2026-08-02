"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { formatPercent } from "@/lib/academy/risk/calculations";
import { LEVERAGE_PRESETS } from "@/lib/academy/risk/constants";
import { runLeverageLab } from "@/lib/academy/risk/simulations";
import { cn } from "@/lib/utils";

import { AnimatedCard } from "./animated-card";
import { AnimatedNumber } from "./animated-number";
import { AnimatedSection } from "./animated-section";

const RISK_COLOR = {
  low: "#4ADE80",
  moderate: "#FACC15",
  high: "#F97316",
  extreme: "#EF4444",
} as const;

export function LiquidationVisualizer() {
  const reduced = useReducedMotion();
  const [leverage, setLeverage] = useState(10);
  const snap = useMemo(() => runLeverageLab(leverage), [leverage]);
  const color = RISK_COLOR[snap.riskLevel];
  // Entry at mid; liquidation distance shrinks toward entry as leverage rises.
  const entryY = 50;
  const liqOffset = Math.max(4, snap.liquidationDistancePercent * 0.85);
  const marginWidth = Math.max(6, snap.marginPercent);

  return (
    <AnimatedSection
      id="leverage"
      eyebrow="Lesson 08"
      title="Leverage Simulator"
      subtitle="Watch the liquidation line crawl toward your entry as leverage rises. Margin shrinks. Risk colors escalate."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <AnimatedCard className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="text-white/70">Leverage</Label>
              <span className="text-sm font-semibold" style={{ color }}>
                {leverage}x
              </span>
            </div>
            <Slider
              min={1}
              max={100}
              step={1}
              value={[leverage]}
              onValueChange={(v) => setLeverage(v[0] ?? leverage)}
              aria-label="Leverage"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {LEVERAGE_PRESETS.map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLeverage(lv)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs transition focus-visible:ring-2 focus-visible:ring-[#4ADE80] focus-visible:outline-none",
                  leverage === lv
                    ? "bg-white/15 text-white"
                    : "bg-white/5 text-white/50 hover:bg-white/10",
                )}
              >
                {lv}x
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-white/45">Margin required</p>
              <AnimatedNumber
                value={snap.marginPercent}
                format={(n) => formatPercent(n, 1)}
                className="text-lg font-semibold text-white"
              />
            </div>
            <div>
              <p className="text-xs text-white/45">Liq. distance</p>
              <AnimatedNumber
                value={snap.liquidationDistancePercent}
                format={(n) => formatPercent(n, 1)}
                className="text-lg font-semibold"
              />
            </div>
          </div>
          <p
            className="rounded-xl border px-3 py-2 text-sm"
            style={{ borderColor: `${color}44`, background: `${color}14`, color }}
            role="status"
          >
            Risk level: <strong className="uppercase">{snap.riskLevel}</strong>
            {snap.riskLevel === "extreme"
              ? " — a small adverse move can liquidate before your thesis stop."
              : " — keep invalidation inside a survivable distance."}
          </p>
        </AnimatedCard>

        <AnimatedCard glow="red" className="relative min-h-[280px] overflow-hidden">
          <p className="mb-4 text-xs text-white/45">Price ladder (simplified isolated margin)</p>
          <div className="relative mx-auto h-56 w-full max-w-xs">
            <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/10" aria-hidden />
            <motion.div
              className="absolute right-2 left-2 h-0.5"
              style={{ background: color }}
              animate={{ top: `${entryY + liqOffset}%` }}
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 20 }}
              aria-label="Liquidation line"
            />
            <div
              className="absolute right-2 left-2 flex items-center justify-between"
              style={{ top: `${entryY}%` }}
            >
              <span className="text-xs text-[#3B82F6]">Entry</span>
              <div className="h-0.5 flex-1 mx-2 bg-[#3B82F6]/80" />
            </div>
            <motion.div
              className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-center"
              animate={{ width: `${marginWidth * 2.2}%`, minWidth: 72 }}
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 18 }}
            >
              <p className="text-[10px] text-white/40">Margin</p>
              <p className="text-sm font-semibold text-white">{formatPercent(snap.marginPercent, 1)}</p>
            </motion.div>
            <motion.p
              className="absolute right-0 text-xs font-medium"
              style={{ color, top: `calc(${entryY + liqOffset}% + 6px)` }}
              animate={{ opacity: 1 }}
            >
              Liquidation
            </motion.p>
          </div>
        </AnimatedCard>
      </div>
    </AnimatedSection>
  );
}
