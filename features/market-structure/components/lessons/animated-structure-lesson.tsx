"use client";

import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import { usePlayback } from "@/features/trading-engine";

import { ChartStage } from "../chart-stage";
import { StructureLegend } from "../structure-legend";
import { TeachPanel } from "../teach-panel";
import { useActiveBeat } from "../../hooks/use-active-beat";
import type { StructureLessonDef } from "../../types/lesson";

interface AnimatedStructureLessonProps {
  lesson: StructureLessonDef;
  onComplete: () => void;
  effectClassName?: string;
}

function LessonHeader({ lesson }: { lesson: StructureLessonDef }) {
  const beat = useActiveBeat(lesson.teachBeats);
  return (
    <>
      <TeachPanel title={lesson.title} subtitle={lesson.subtitle} beat={beat} />
      <StructureLegend />
    </>
  );
}

function LessonActions({
  lesson,
  onComplete,
}: {
  lesson: StructureLessonDef;
  onComplete: () => void;
}) {
  const { currentIndex, replay } = usePlayback();
  const totalHint = lesson.teachBeats.at(-1)?.atIndex ?? 0;
  const canComplete = currentIndex >= Math.max(totalHint - 2, 0);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button type="button" variant="secondary" className="rounded-2xl" onClick={replay}>
        Replay
      </Button>
      <Button
        type="button"
        className="rounded-2xl bg-[#4ADE80] text-[#05070B] hover:bg-[#4ADE80]/90"
        disabled={!canComplete}
        onClick={onComplete}
      >
        Mark complete
      </Button>
    </div>
  );
}

/**
 * Shared animated structure lesson — HH, HL, LH, LL, formation, range.
 */
export function AnimatedStructureLesson({
  lesson,
  onComplete,
  effectClassName,
}: AnimatedStructureLessonProps) {
  const scenario = useMemo(() => lesson.createScenario(), [lesson]);

  return (
    <ChartStage
      scenario={scenario}
      height={440}
      effectClassName={effectClassName}
      header={<LessonHeader lesson={lesson} />}
    >
      <LessonActions lesson={lesson} onComplete={onComplete} />
    </ChartStage>
  );
}
