"use client";

import { useMemo, useState } from "react";

import { TREND_CHECKLIST } from "../../constants/sections";
import { useChartReplay } from "../../hooks/use-chart-replay";
import type { ChartLabel, TradeLevels } from "../../types";
import { generateTrendContinuation } from "../../utils/generate-candles";
import {
  MistakeCard,
  SuccessCard,
  TipCard,
  WarningCard,
} from "../academy/lesson-cards";
import { SectionShell } from "../academy/section-shell";
import { PositionOverlay } from "../trading/position-overlay";
import { ReplayControls } from "../trading/replay-controls";
import { Timeline } from "../trading/timeline";
import { TradingChart } from "../trading/trading-chart";

type MistakeMode = "none" | "early" | "pullback" | "chase";

export function TrendContinuationSection() {
  const candles = useMemo(() => generateTrendContinuation(), []);
  const replay = useChartReplay({ length: candles.length, autoplay: true });
  const [mistake, setMistake] = useState<MistakeMode>("none");
  const [levels, setLevels] = useState<TradeLevels>({
    side: "long",
    entry: 103.4,
    stop: 101.8,
    takeProfit: 108.2,
  });

  const labels: ChartLabel[] = useMemo(() => {
    const base: ChartLabel[] = [];
    candles.forEach((c, i) => {
      if (!c.label) return;
      base.push({
        id: `tc-${i}`,
        text: c.label,
        index: i,
        price: c.high,
        tone:
          c.label === "Rejection" || c.label === "Break" || c.label === "Continuation"
            ? "bullish"
            : "neutral",
      });
    });

    if (mistake === "early") {
      base.push({ id: "bad-early", text: "Too early", index: 6, price: 104.2, tone: "warning" });
    }
    if (mistake === "pullback") {
      base.push({
        id: "bad-pb",
        text: "Catching knife",
        index: 7,
        price: 102.6,
        tone: "warning",
      });
    }
    if (mistake === "chase") {
      base.push({
        id: "bad-chase",
        text: "Chase",
        index: 11,
        price: 107.5,
        tone: "warning",
      });
    }
    if (mistake === "none" && replay.index >= 10) {
      base.push({
        id: "good-entry",
        text: "Entry",
        index: 10,
        price: 105.5,
        tone: "success",
      });
    }
    return base.filter((l) => l.index <= replay.index);
  }, [candles, mistake, replay.index]);

  const trade =
    mistake === "none" && replay.index >= 9
      ? levels
      : mistake !== "none"
        ? {
            ...levels,
            entry: mistake === "early" ? 103.8 : mistake === "pullback" ? 102.8 : 107.2,
            stop: mistake === "chase" ? 104.5 : levels.stop,
          }
        : null;

  return (
    <SectionShell
      id="trend-continuation"
      eyebrow="Model 1 · Highest probability"
      title="Trend Continuation"
      subtitle="Higher highs, higher lows, pullback to value, rejection, then enter on the break of the confirmation candle."
    >
      <div className="space-y-3">
        <TradingChart
          candles={candles}
          visibleCount={replay.index + 1}
          showEma
          emaPeriod={8}
          labels={labels}
          trade={trade}
          tradeEntryIndex={mistake === "none" ? 10 : mistake === "early" ? 6 : mistake === "pullback" ? 7 : 11}
          ariaLabel="Trend continuation educational chart"
          height={380}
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

      <div className="flex flex-wrap gap-2" role="group" aria-label="Incorrect entry examples">
        {(
          [
            ["none", "Correct path"],
            ["early", "Too early"],
            ["pullback", "During pullback"],
            ["chase", "After huge candle"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMistake(id)}
            aria-pressed={mistake === id}
            className={
              mistake === id
                ? "rounded-full bg-sky-500 px-3 py-1.5 text-xs font-medium text-white"
                : "rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/70 hover:bg-white/10"
            }
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <MistakeCard title="Incorrect entries">
          Entering too early, mid-pullback, or chasing the expansion candle destroys RR and raises stop-out odds.
        </MistakeCard>
        <SuccessCard title="Correct entry">
          Wait → confirmation (rejection) → break of candle high → enter with stop beyond the HL.
        </SuccessCard>
      </div>

      <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
        <h3 className="text-sm font-semibold text-white">Continuation checklist</h3>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {TREND_CHECKLIST.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 rounded-lg bg-black/20 px-3 py-2 text-sm text-white/70"
            >
              <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <WarningCard title="Risk first">
        Define the stop at structure before you fall in love with the target.
      </WarningCard>

      <PositionOverlay
        levels={levels}
        structureBuffer={1.6}
        onStopChange={(stop) => setLevels((l) => ({ ...l, stop }))}
        onTpChange={(takeProfit) => setLevels((l) => ({ ...l, takeProfit }))}
      />

      <TipCard title="Trigger">
        The entry is not the pullback low — it is the break of the bullish rejection candle high.
      </TipCard>
    </SectionShell>
  );
}
