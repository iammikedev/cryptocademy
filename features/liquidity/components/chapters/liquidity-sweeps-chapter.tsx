"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { useTimelinePlayer } from "../../hooks/use-timeline-player";
import {
  createIdleSweepState,
  sweepBuySide,
  sweepSellSide,
  type SweepState,
} from "../../simulator/sweep-engine";
import { LiquidityChart } from "../chart/liquidity-chart";
import { ContinueButton } from "../ui/continue-button";
import { GlassPanel } from "../ui/glass-panel";
import { LessonCard } from "../ui/lesson-card";
import { TimelinePlayer } from "../ui/timeline-player";

interface LiquiditySweepsChapterProps {
  onContinue: () => void;
}

export function LiquiditySweepsChapter({ onContinue }: LiquiditySweepsChapterProps) {
  const reduced = useReducedMotion();
  const [state, setState] = useState<SweepState>(() => createIdleSweepState());
  const [runId, setRunId] = useState(0);

  function applySweep(next: SweepState) {
    setState(next);
    setRunId((id) => id + 1);
  }

  return (
    <LessonCard
      eyebrow="Chapter 7"
      title="Liquidity Sweeps"
      subtitle="Trigger a sweep and watch price react."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            className="rounded-xl bg-[#FACC15] text-[#05070B] hover:bg-[#FACC15]/90"
            onClick={() => applySweep(sweepBuySide())}
          >
            Sweep Buy Side
          </Button>
          <Button
            type="button"
            className="rounded-xl bg-[#60A5FA] text-[#05070B] hover:bg-[#60A5FA]/90"
            onClick={() => applySweep(sweepSellSide())}
          >
            Sweep Sell Side
          </Button>
          <Button
            type="button"
            variant="secondary"
            className="rounded-xl bg-white/5 text-white hover:bg-white/10"
            onClick={() => applySweep(createIdleSweepState())}
          >
            Reset range
          </Button>
        </div>

        <SweepPlayback key={runId} state={state} reduced={reduced} />
      </div>
    </LessonCard>
  );
}

function SweepPlayback({ state, reduced }: { state: SweepState; reduced: boolean }) {
  const player = useTimelinePlayer({
    length: state.candles.length,
    intervalMs: 420,
    autoPlay: state.mode !== "idle",
  });

  return (
    <>
      <LiquidityChart
        candles={state.candles}
        visibleCount={player.index + 1}
        activeIndex={player.index}
        zones={state.zones}
        height={320}
        ariaLabel="Liquidity sweep simulator"
      />

      <TimelinePlayer
        progress={player.progress}
        playing={player.playing}
        onPlay={player.play}
        onPause={player.pause}
        onRestart={player.restart}
        phaseLabel={state.mode === "idle" ? "Range" : `Sweep ${state.mode}-side`}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={state.message}
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassPanel>
            <p className="text-sm text-white/70">{state.message}</p>
          </GlassPanel>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
