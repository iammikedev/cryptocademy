"use client";

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { usePlayback, useTradingEngine } from "@/features/trading-engine";
import { cn } from "@/lib/utils";

import { ChartStage } from "../chart-stage";
import { TeachPanel } from "../teach-panel";
import type { StructureLessonDef } from "../../types/lesson";
import type { TrendPhase } from "../../types/market";

interface MarketReplayLessonProps {
  lesson: StructureLessonDef;
  onComplete: () => void;
}

function ReplayControls({ onComplete }: { onComplete: () => void }) {
  const { seek, setSpeed, pause } = useTradingEngine();
  const { currentIndex, replay } = usePlayback();
  const [prediction, setPrediction] = useState<TrendPhase | null>(null);
  const [calls, setCalls] = useState(0);

  useEffect(() => {
    setSpeed(1);
    pause();
    seek(0);
  }, [setSpeed, pause, seek]);

  function revealNext() {
    setPrediction(null);
    seek(currentIndex + 1);
  }

  function choose(phase: TrendPhase) {
    setPrediction(phase);
    setCalls((c) => c + 1);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl border border-white/5 bg-[#141A22] p-4">
        <p className="text-sm font-medium text-white">
          Before the next candle — what do you expect?
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(
            [
              ["continuation", "Continuation"],
              ["reversal", "Reversal"],
              ["compression", "Range"],
            ] as const
          ).map(([value, label]) => (
            <Button
              key={value}
              type="button"
              variant={prediction === value ? "default" : "secondary"}
              className={cn("rounded-2xl", prediction === value && "bg-[#60A5FA] text-[#05070B]")}
              onClick={() => choose(value)}
            >
              {label}
            </Button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            type="button"
            className="rounded-2xl"
            disabled={!prediction}
            onClick={revealNext}
          >
            Reveal next candle
          </Button>
          <Button type="button" variant="secondary" className="rounded-2xl" onClick={replay}>
            Restart
          </Button>
          <span className="self-center text-xs text-white/40">
            Bar {currentIndex + 1} · Predictions {calls}
          </span>
        </div>
      </div>

      {calls >= 15 ? (
        <Button
          type="button"
          className="rounded-2xl bg-[#4ADE80] text-[#05070B]"
          onClick={onComplete}
        >
          Mark complete
        </Button>
      ) : (
        <p className="text-xs text-white/40">Make at least 15 predictions to complete.</p>
      )}
    </div>
  );
}

export function MarketReplayLesson({ lesson, onComplete }: MarketReplayLessonProps) {
  const scenario = useMemo(() => lesson.createScenario(), [lesson]);

  return (
    <ChartStage
      scenario={scenario}
      height={400}
      autoPlay={false}
      showToolbar={false}
      header={
        <TeachPanel
          title={lesson.title}
          subtitle={lesson.subtitle}
          beat={lesson.teachBeats[0] ?? null}
        />
      }
    >
      <ReplayControls onComplete={onComplete} />
    </ChartStage>
  );
}
