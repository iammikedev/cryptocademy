"use client";

import { useCallback, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import type { Scenario } from "@/features/trading-engine";

import { ChartStage } from "../chart-stage";
import { TeachPanel } from "../teach-panel";
import { hitClickTarget, markersToClickTargets } from "../../lib/click-targets";
import {
  generateBosMarket,
  generateBullishTrendMarket,
  generateChochMarket,
} from "../../lib/market-generator";
import { marketToScenario } from "../../lib/scenario-builder";
import { useModuleProgressStore } from "../../stores/progress-store";
import type { StructureLessonDef } from "../../types/lesson";
import type { ClickPracticeTarget, ClickTargetKind, GeneratedMarket } from "../../types/market";

function createPracticeMarket(kinds: ClickTargetKind[], seed: number): GeneratedMarket {
  if (kinds.includes("BOS")) return generateBosMarket({ seed, startPrice: 64_200 });
  if (kinds.includes("CHOCH")) return generateChochMarket({ seed, startPrice: 3_420 });
  return generateBullishTrendMarket({ seed, startPrice: 64_000 });
}

interface ClickPracticeLessonProps {
  lesson: StructureLessonDef;
  onComplete: () => void;
}

export function ClickPracticeLesson({ lesson, onComplete }: ClickPracticeLessonProps) {
  const setPracticeScore = useModuleProgressStore((s) => s.setPracticeScore);
  const kinds = lesson.clickTargets ?? ["HH"];
  const [seed, setSeed] = useState(() => Date.now() % 10_000);
  const [found, setFound] = useState<Set<string>>(() => new Set());
  const [misses, setMisses] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const market = useMemo(() => createPracticeMarket(kinds, seed), [kinds, seed]);
  const targets: ClickPracticeTarget[] = useMemo(
    () => markersToClickTargets(market.markers, kinds),
    [market.markers, kinds],
  );

  const scenario: Scenario = useMemo(
    () =>
      marketToScenario(market, {
        id: `${lesson.id}-${seed}`,
        title: lesson.title,
        description: lesson.subtitle,
        hideLabels: true,
      }),
    [market, lesson.id, lesson.title, lesson.subtitle, seed],
  );

  const score = targets.length === 0 ? 0 : Math.round((found.size / targets.length) * 100);
  const done = targets.length > 0 && found.size >= targets.length;

  const onCandleClick = useCallback(
    ({ index }: { index: number; price: number }) => {
      const hit = hitClickTarget(targets, found, index, 1);
      if (hit) {
        const next = new Set(found);
        next.add(hit.id);
        setFound(next);
        setFeedback(`✓ ${hit.kind}`);
        if (next.size >= targets.length) {
          setPracticeScore(lesson.id, 100);
        }
      } else {
        setMisses((m) => m + 1);
        setFeedback("Miss — compare to the prior swing.");
      }
    },
    [found, targets, lesson.id, setPracticeScore],
  );

  function reshuffle() {
    setSeed(Date.now() % 10_000);
    setFound(new Set());
    setMisses(0);
    setFeedback(null);
  }

  return (
    <div className="flex flex-col gap-4">
      <TeachPanel
        title={lesson.title}
        subtitle={lesson.subtitle}
        beat={lesson.teachBeats[0] ?? null}
      />

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/5 bg-[#141A22] px-4 py-3 text-sm">
        <span className="text-white/70">
          Found <strong className="text-[#4ADE80]">{found.size}</strong> / {targets.length}
        </span>
        <span className="text-white/40">Misses {misses}</span>
        <span className="text-white/40">Score {score}%</span>
        {feedback ? <span className="text-[#60A5FA]">{feedback}</span> : null}
        <Button type="button" variant="secondary" size="sm" className="ml-auto rounded-xl" onClick={reshuffle}>
          New market
        </Button>
      </div>

      <ChartStage
        scenario={scenario}
        height={420}
        autoPlay={false}
        onCandleClick={onCandleClick}
      />

      {done ? (
        <Button
          type="button"
          className="rounded-2xl bg-[#4ADE80] text-[#05070B]"
          onClick={() => {
            setPracticeScore(lesson.id, score);
            onComplete();
          }}
        >
          Mark complete · Replay infinitely via New market
        </Button>
      ) : (
        <p className="text-xs text-white/40">Click candles that match the target structure labels.</p>
      )}
    </div>
  );
}
