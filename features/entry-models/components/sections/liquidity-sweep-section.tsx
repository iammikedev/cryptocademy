"use client";

import { useMemo } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { useChartReplay } from "../../hooks/use-chart-replay";
import type { ChartArrow, GlowNode } from "../../types";
import { generateLiquiditySweep } from "../../utils/generate-candles";
import { LessonCard, TipCard } from "../academy/lesson-cards";
import { SectionShell } from "../academy/section-shell";
import { ReplayControls } from "../trading/replay-controls";
import { Timeline } from "../trading/timeline";
import { TradingChart } from "../trading/trading-chart";

const PHASES = [
  { id: "retail", title: "Retail stops", body: "Stops cluster below the obvious swing low." },
  { id: "sweep", title: "Market sweeps", body: "Price spikes through the pool and fills the orders." },
  { id: "institutions", title: "Institutions enter", body: "Larger players absorb liquidity and reverse." },
  { id: "reversal", title: "Reversal", body: "Close back above the level confirms the hunt is done." },
] as const;

export function LiquiditySweepSection() {
  const reduced = useReducedMotion();
  const candles = useMemo(() => generateLiquiditySweep(), []);
  const replay = useChartReplay({ length: candles.length, autoplay: true, stepMs: 400 });

  const phaseIndex =
    replay.index < 7 ? 0 : replay.index < 9 ? 1 : replay.index < 10 ? 2 : 3;

  const glows: GlowNode[] = useMemo(() => {
    const nodes: GlowNode[] = [];
    if (replay.index >= 6) {
      nodes.push({
        id: "retail",
        index: 7,
        price: 98.7,
        label: "Retail SL",
        tone: "retail",
      });
    }
    if (replay.index >= 8) {
      nodes.push({
        id: "sweep",
        index: 8,
        price: 96.6,
        label: "Sweep",
        tone: "sweep",
      });
    }
    if (replay.index >= 10) {
      nodes.push({
        id: "inst",
        index: 10,
        price: 101,
        label: "Institutions",
        tone: "institution",
      });
    }
    if (replay.index >= 11) {
      nodes.push({
        id: "rev",
        index: 11,
        price: 103.5,
        label: "Reversal",
        tone: "reversal",
      });
    }
    return nodes;
  }, [replay.index]);

  const arrows: ChartArrow[] = useMemo(() => {
    if (replay.index < 9) return [];
    return [
      {
        id: "a1",
        fromIndex: 7,
        fromPrice: 98.8,
        toIndex: 8,
        toPrice: 96.8,
        tone: "bearish",
      },
      {
        id: "a2",
        fromIndex: 8,
        fromPrice: 97.2,
        toIndex: 10,
        toPrice: 102,
        tone: "bullish",
      },
    ];
  }, [replay.index]);

  return (
    <SectionShell
      id="liquidity-sweep"
      eyebrow="Microstructure"
      title="Liquidity Sweep"
      subtitle="Retail stop losses → market sweeps → institutions enter → reversal. Watch the glow path."
    >
      <div className="space-y-3">
        <TradingChart
          candles={candles}
          visibleCount={replay.index + 1}
          glows={glows}
          arrows={arrows}
          showEma={false}
          height={360}
          ariaLabel="Liquidity sweep educational chart"
        />
        <ReplayControls
          playing={replay.playing}
          speed={replay.speed}
          onToggle={replay.toggle}
          onStepForward={replay.stepForward}
          onStepBack={replay.stepBack}
          onReset={replay.reset}
          onSpeedChange={replay.setSpeed}
        />
        <Timeline length={candles.length} index={replay.index} onScrub={replay.scrub} />
      </div>

      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PHASES.map((phase, i) => {
          const active = i === phaseIndex;
          const done = i < phaseIndex;
          return (
            <motion.li
              key={phase.id}
              animate={
                reduced
                  ? undefined
                  : active
                    ? { scale: 1.02, opacity: 1 }
                    : { scale: 1, opacity: done ? 0.85 : 0.45 }
              }
              className={
                active
                  ? "rounded-2xl border border-sky-400/40 bg-sky-400/10 p-4"
                  : "rounded-2xl border border-white/8 bg-white/[0.03] p-4"
              }
            >
              <p className="text-[11px] tracking-wide text-white/40 uppercase">
                Step {i + 1}
              </p>
              <p className="mt-1 text-sm font-semibold text-white">{phase.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-white/55">{phase.body}</p>
            </motion.li>
          );
        })}
      </ol>

      <LessonCard title="Do not become the liquidity" eyebrow="Rule">
        Obvious stops are targets. Let the sweep print, then trade the reaction with confirmation.
      </LessonCard>
      <TipCard title="Close matters">
        A wick beyond the level that closes back inside is a hunt — not a breakout.
      </TipCard>
    </SectionShell>
  );
}
