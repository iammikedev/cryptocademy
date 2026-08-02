"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { useChartReplay } from "../../hooks/use-chart-replay";
import type { ChartLabel, HorizontalLevel } from "../../types";
import {
  generateBreakoutRetest,
  generateFalseBreakout,
} from "../../utils/generate-candles";
import {
  LessonCard,
  MistakeCard,
  SuccessCard,
  TipCard,
} from "../academy/lesson-cards";
import { SectionShell } from "../academy/section-shell";
import { ReplayControls } from "../trading/replay-controls";
import { Timeline } from "../trading/timeline";
import { TradingChart } from "../trading/trading-chart";

type BreakoutKind = "good" | "weak" | "false";

export function BreakoutRetestSection() {
  const good = useMemo(() => generateBreakoutRetest(), []);
  const weak = useMemo(() => {
    const base = generateBreakoutRetest().map((c, i) =>
      i === 6 ? { ...c, volume: 340, label: "Weak BO" } : c,
    );
    return base;
  }, []);
  const fake = useMemo(() => generateFalseBreakout(), []);
  const [kind, setKind] = useState<BreakoutKind>("good");

  const candles = kind === "good" ? good : kind === "weak" ? weak : fake;
  const replay = useChartReplay({
    length: candles.length,
    autoplay: true,
    stepMs: 380,
  });
  const kindRef = useRef(kind);

  useEffect(() => {
    if (kindRef.current === kind) return;
    kindRef.current = kind;
    replay.reset();
    replay.play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind]);

  const levels: HorizontalLevel[] = useMemo(
    () => [
      {
        id: "res",
        price: 101.3,
        kind: "resistance",
        label: "Resistance",
        fromIndex: 0,
        toIndex: Math.min(replay.index, candles.length - 1),
      },
    ],
    [replay.index, candles.length],
  );

  const labels: ChartLabel[] = useMemo(() => {
    const out: ChartLabel[] = [];
    candles.forEach((c, i) => {
      if (!c.label || i > replay.index) return;
      out.push({
        id: `bo-${i}`,
        text: c.label,
        index: i,
        price: c.high,
        tone: c.label.includes("Fail") || c.label.includes("Weak") ? "warning" : "bullish",
      });
    });
    return out;
  }, [candles, replay.index]);

  return (
    <SectionShell
      id="breakout-retest"
      eyebrow="Model 2"
      title="Breakout Retest"
      subtitle="Compression builds energy. Breakout proves intent. Retest confirms the level flipped — then continue."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Breakout quality">
        {(
          [
            ["good", "Good breakout"],
            ["weak", "Weak breakout"],
            ["false", "False breakout"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={kind === id}
            onClick={() => setKind(id)}
            className={
              kind === id
                ? "rounded-full bg-sky-500 px-3 py-1.5 text-xs font-medium text-white"
                : "rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/70 hover:bg-white/10"
            }
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        <TradingChart
          key={kind}
          candles={candles}
          visibleCount={replay.index + 1}
          levels={levels}
          labels={labels}
          showEma={false}
          height={360}
          ariaLabel={`${kind} breakout educational chart`}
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

      <div className="grid gap-3 md:grid-cols-3">
        <LessonCard title="Good" eyebrow="Volume expands">
          Break candle prints elevated volume, closes beyond resistance, and retest holds as support.
        </LessonCard>
        <MistakeCard title="Weak">
          Price nudges through on light volume. No follow-through. Often returns to the range.
        </MistakeCard>
        <MistakeCard title="False">
          Spike through the level, then close back inside — liquidity grab dressed as a breakout.
        </MistakeCard>
      </div>

      <SuccessCard title="Professional sequence">
        Resistance → Compression → Breakout → Retest hold → Continuation entry.
      </SuccessCard>
      <TipCard title="Volume tells the truth">
        Compare the break candle volume to the compression average. Real breaks usually stand out.
      </TipCard>
    </SectionShell>
  );
}
