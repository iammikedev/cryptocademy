"use client";

import { useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { useTimelinePlayer } from "../../hooks/use-timeline-player";
import { generateStopHuntSeries } from "../../utils/generate-candles";
import { LiquidityChart } from "../chart/liquidity-chart";
import { ContinueButton } from "../ui/continue-button";
import { GlassPanel } from "../ui/glass-panel";
import { InstitutionTrader } from "../ui/institution-trader";
import { LessonCard } from "../ui/lesson-card";
import { RetailTrader } from "../ui/retail-trader";
import { TimelinePlayer } from "../ui/timeline-player";

interface StopHuntsChapterProps {
  onContinue: () => void;
}

const PHASES = [
  {
    title: "Phase 1 — Retail buys",
    cue: "FOMO entries pile in on the climb.",
    retail: "fomo" as const,
    institution: "collecting" as const,
    endIndex: 4,
  },
  {
    title: "Phase 2 — Breakout",
    cue: "Price clears the high — traps late longs.",
    retail: "fomo" as const,
    institution: "collecting" as const,
    endIndex: 5,
  },
  {
    title: "Phase 3 — Stops trigger",
    cue: "Cascade of stop losses provides exit liquidity.",
    retail: "fear" as const,
    institution: "collecting" as const,
    endIndex: 7,
  },
  {
    title: "Phase 4 — Institutions enter",
    cue: "Larger players lean the other way into the flush.",
    retail: "fear" as const,
    institution: "entering" as const,
    endIndex: 8,
  },
  {
    title: "Phase 5 — Market reverses",
    cue: "The hunt ends — price fades the breakout.",
    retail: "fear" as const,
    institution: "distributing" as const,
    endIndex: 10,
  },
] as const;

export function StopHuntsChapter({ onContinue }: StopHuntsChapterProps) {
  const reduced = useReducedMotion();
  const candles = useMemo(() => generateStopHuntSeries(), []);
  const player = useTimelinePlayer({
    length: PHASES.length,
    intervalMs: 1600,
    autoPlay: true,
  });

  const phase = PHASES[player.index] ?? PHASES[0]!;
  const visibleCount = phase.endIndex + 1;
  const stopsTriggered = player.index >= 2;

  return (
    <LessonCard
      eyebrow="Chapter 6"
      title="Stop Hunts"
      subtitle="Five phases from bait to reverse."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <RetailTrader emotion={phase.retail} />
          <InstitutionTrader action={phase.institution} />
        </div>

        <LiquidityChart
          candles={candles}
          visibleCount={visibleCount}
          activeIndex={visibleCount - 1}
          zones={[
            {
              id: "hunt-zone",
              side: "buy",
              priceHigh: 105.8,
              priceLow: 104.9,
              fromIndex: 3,
              toIndex: Math.min(visibleCount - 1, 7),
              label: "Stop cluster",
              pulse: player.index >= 1,
            },
          ]}
          stops={[
            {
              id: "hunt-sl",
              side: "buy",
              price: 105.4,
              index: 4,
              triggered: stopsTriggered,
            },
          ]}
          arrows={
            player.index >= 4
              ? [
                  {
                    id: "hunt-rev",
                    fromIndex: 5,
                    fromPrice: 107,
                    toIndex: 10,
                    toPrice: 99.4,
                    tone: "bearish",
                  },
                ]
              : []
          }
          height={340}
        />

        <TimelinePlayer
          progress={player.progress}
          playing={player.playing}
          onPlay={player.play}
          onPause={player.pause}
          onRestart={player.restart}
          phaseLabel={phase.title}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={phase.title}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
          >
            <GlassPanel>
              <p className="text-sm font-semibold text-white">{phase.title}</p>
              <p className="mt-1 text-sm text-white/55">{phase.cue}</p>
            </GlassPanel>
          </motion.div>
        </AnimatePresence>
      </div>
    </LessonCard>
  );
}
