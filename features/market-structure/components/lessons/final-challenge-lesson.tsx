"use client";

import { useCallback, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import type { Scenario } from "@/features/trading-engine";

import { ChartStage } from "../chart-stage";
import { TeachPanel } from "../teach-panel";
import { hitClickTarget, markersToClickTargets } from "../../lib/click-targets";
import { generateChochMarket } from "../../lib/market-generator";
import { marketToScenario } from "../../lib/scenario-builder";
import { useModuleProgressStore } from "../../stores/progress-store";
import type { StructureLessonDef } from "../../types/lesson";
import type { ClickPracticeTarget, ClickTargetKind } from "../../types/market";

interface FinalChallengeLessonProps {
  lesson: StructureLessonDef;
  onComplete: () => void;
}

const ALL_KINDS: ClickTargetKind[] = ["HH", "HL", "LH", "LL", "BOS", "CHOCH"];

export function FinalChallengeLesson({ lesson, onComplete }: FinalChallengeLessonProps) {
  const setChallengeAccuracy = useModuleProgressStore((s) => s.setChallengeAccuracy);
  const [seed] = useState(418);
  const [mode, setMode] = useState<ClickTargetKind>("HH");
  const [found, setFound] = useState<Set<string>>(() => new Set());
  const [attempts, setAttempts] = useState(0);

  const market = useMemo(
    () => generateChochMarket({ seed, startPrice: 64_100 }),
    [seed],
  );

  const targets: ClickPracticeTarget[] = useMemo(
    () => markersToClickTargets(market.markers, ALL_KINDS),
    [market.markers],
  );

  const scenario: Scenario = useMemo(
    () =>
      marketToScenario(market, {
        id: "ms-final-challenge",
        title: "Final Challenge",
        description: "Identify all structure without labels.",
        hideLabels: true,
      }),
    [market],
  );

  const modeTargets = targets.filter((t) => t.kind === mode);
  const modeFound = [...found].filter((id) => modeTargets.some((t) => t.id === id)).length;
  const accuracy =
    attempts === 0 ? 0 : Math.round((found.size / Math.max(attempts, 1)) * 100);

  const onCandleClick = useCallback(
    ({ index }: { index: number }) => {
      setAttempts((a) => a + 1);
      const hit = hitClickTarget(modeTargets, found, index, 1);
      if (hit) {
        setFound((prev) => new Set(prev).add(hit.id));
      }
    },
    [modeTargets, found],
  );

  const allDone = found.size >= targets.length && targets.length > 0;

  return (
    <div className="flex flex-col gap-4">
      <TeachPanel
        title={lesson.title}
        subtitle={lesson.subtitle}
        beat={lesson.teachBeats[0] ?? null}
      />

      <div className="flex flex-wrap gap-2">
        {ALL_KINDS.map((kind) => (
          <Button
            key={kind}
            type="button"
            size="sm"
            variant={mode === kind ? "default" : "secondary"}
            className="rounded-xl"
            onClick={() => setMode(kind)}
          >
            {kind}
          </Button>
        ))}
      </div>

      <div className="rounded-2xl border border-white/5 bg-[#141A22] px-4 py-3 text-sm text-white/60">
        Tagging <span className="text-white">{mode}</span> · {modeFound}/{modeTargets.length} ·
        Overall {found.size}/{targets.length} · Accuracy {accuracy}%
      </div>

      <ChartStage
        scenario={scenario}
        height={420}
        autoPlay={false}
        onCandleClick={onCandleClick}
      />

      <Button
        type="button"
        className="rounded-2xl bg-[#4ADE80] text-[#05070B]"
        disabled={!allDone}
        onClick={() => {
          setChallengeAccuracy(accuracy);
          onComplete();
        }}
      >
        {allDone ? "Finish challenge" : "Find every structure label to finish"}
      </Button>
    </div>
  );
}
