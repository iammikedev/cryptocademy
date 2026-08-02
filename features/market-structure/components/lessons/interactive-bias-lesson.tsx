"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { usePlayback } from "@/features/trading-engine";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { ChartStage } from "../chart-stage";
import { TeachPanel } from "../teach-panel";
import { useActiveBeat } from "../../hooks/use-active-beat";
import type { StructureLessonDef } from "../../types/lesson";
import type { MarketBias } from "../../types/market";

interface InteractiveBiasLessonProps {
  lesson: StructureLessonDef;
  onComplete: () => void;
}

function BiasHeader({ lesson }: { lesson: StructureLessonDef }) {
  const beat = useActiveBeat(lesson.teachBeats);
  return <TeachPanel title={lesson.title} subtitle={lesson.subtitle} beat={beat} />;
}

function BiasControls({
  lesson,
  onComplete,
}: {
  lesson: StructureLessonDef;
  onComplete: () => void;
}) {
  const { next, currentIndex, replay } = usePlayback();
  const [guess, setGuess] = useState<MarketBias | null>(null);
  const expected = lesson.expectedBias ?? "bullish";
  const correct = guess === expected;
  const reduced = useReducedMotion();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" className="rounded-2xl" onClick={() => next()}>
          Next Candle
        </Button>
        <Button type="button" variant="secondary" className="rounded-2xl" onClick={replay}>
          Restart
        </Button>
        <span className="text-xs text-white/40">Bar {currentIndex + 1}</span>
      </div>

      <div className="rounded-2xl border border-white/5 bg-[#141A22] p-4">
        <p className="text-sm font-medium text-white">What is the bias?</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(["bullish", "bearish", "range"] as const).map((bias) => (
            <Button
              key={bias}
              type="button"
              variant={guess === bias ? "default" : "secondary"}
              className={cn(
                "rounded-2xl capitalize",
                guess === bias && correct && "bg-[#4ADE80] text-[#05070B]",
                guess === bias && !correct && "bg-[#F87171] text-white",
              )}
              onClick={() => setGuess(bias)}
            >
              {bias}?
            </Button>
          ))}
        </div>

        {guess ? (
          <motion.p
            className={cn("mt-3 text-sm", correct ? "text-[#4ADE80]" : "text-[#F87171]")}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {correct
              ? "Correct — rising HH/HL = bullish; falling LH/LL = bearish; overlap = range."
              : "Not yet — compare successive swing highs and lows."}
          </motion.p>
        ) : null}

        {correct ? (
          <Button
            type="button"
            className="mt-4 rounded-2xl bg-[#4ADE80] text-[#05070B]"
            onClick={onComplete}
          >
            Mark complete
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export function InteractiveBiasLesson({ lesson, onComplete }: InteractiveBiasLessonProps) {
  const scenario = useMemo(() => lesson.createScenario(), [lesson]);

  return (
    <ChartStage
      scenario={scenario}
      height={400}
      autoPlay={false}
      showToolbar
      header={<BiasHeader lesson={lesson} />}
    >
      <BiasControls lesson={lesson} onComplete={onComplete} />
    </ChartStage>
  );
}
