"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

import { useChartReplay } from "../../hooks/use-chart-replay";
import { useEntryModelsProgressStore } from "../../stores/progress-store";
import type { EntrySide, SimulatorResult, TradeLevels } from "../../types";
import { generateSimulatorSeries } from "../../utils/generate-candles";
import { formatPrice, formatRr, riskReward } from "../../utils/math";
import {
  LessonCard,
  MistakeCard,
  SuccessCard,
  TipCard,
  WarningCard,
} from "../academy/lesson-cards";
import { SectionShell } from "../academy/section-shell";
import { ReplayControls } from "../trading/replay-controls";
import { Timeline } from "../trading/timeline";
import { TradingChart } from "../trading/trading-chart";

type Phase = "plan" | "running" | "done";

const REVEAL_UNTIL = 28;

export function SimulatorSection() {
  const [seed, setSeed] = useState(7);
  const candles = useMemo(() => generateSimulatorSeries(seed), [seed]);
  const visibleBase = useMemo(() => candles.slice(0, REVEAL_UNTIL), [candles]);

  const [phase, setPhase] = useState<Phase>("plan");
  const [side, setSide] = useState<EntrySide | null>(null);
  const [levels, setLevels] = useState<TradeLevels | null>(null);
  const [result, setResult] = useState<SimulatorResult | null>(null);
  const finishedRef = useRef(false);

  const markSimulatorCompleted = useEntryModelsProgressStore((s) => s.markSimulatorCompleted);
  const completeSection = useEntryModelsProgressStore((s) => s.completeSection);

  const levelsRef = useRef(levels);
  const sideRef = useRef(side);
  levelsRef.current = levels;
  sideRef.current = side;

  const replay = useChartReplay({
    length: candles.length,
    autoplay: false,
    stepMs: 280,
    onComplete: () => {
      const trade = levelsRef.current;
      const tradeSide = sideRef.current;
      if (finishedRef.current || !trade || !tradeSide) return;
      finishedRef.current = true;
      const next = evaluateTrade(trade, tradeSide, candles);
      setResult(next);
      setPhase("done");
      markSimulatorCompleted(next.outcome === "win");
      completeSection("simulator");
    },
  });

  useEffect(() => {
    if (phase !== "running") return;
    replay.scrub(REVEAL_UNTIL - 1);
    replay.play();
    // Intentionally only when phase flips to running
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const shownCount =
    phase === "plan" ? REVEAL_UNTIL : Math.min(Math.max(replay.index + 1, REVEAL_UNTIL), candles.length);

  function place(nextSide: EntrySide) {
    const entry = visibleBase[visibleBase.length - 1]?.close ?? 100;
    const buffer = 1.8;
    finishedRef.current = false;
    setSide(nextSide);
    setLevels({
      side: nextSide,
      entry,
      stop: nextSide === "long" ? entry - buffer : entry + buffer,
      takeProfit: nextSide === "long" ? entry + buffer * 2.4 : entry - buffer * 2.4,
    });
    setResult(null);
    setPhase("running");
  }

  function resetAll() {
    finishedRef.current = false;
    setSeed((s) => s + 3);
    setPhase("plan");
    setSide(null);
    setLevels(null);
    setResult(null);
    replay.reset();
  }

  const support = Math.min(...visibleBase.map((c) => c.low)) + 0.4;
  const resistance = Math.max(...visibleBase.map((c) => c.high)) - 0.3;

  return (
    <SectionShell
      id="simulator"
      eyebrow="Practice"
      title="Entry Simulator"
      subtitle="Fake TradingView. Read the chart, choose LONG or SHORT, then watch the path resolve."
      markCompleteOnView={false}
    >
      <WarningCard title="Educational simulation">
        Candles are synthetic. This is practice for decision quality — not live market data or financial advice.
      </WarningCard>

      <div className="space-y-3">
        <TradingChart
          candles={candles}
          visibleCount={shownCount}
          showEma
          emaPeriod={12}
          levels={[
            {
              id: "sup",
              price: support,
              kind: "support",
              label: "Support",
              fromIndex: 0,
              toIndex: shownCount - 1,
            },
            {
              id: "res",
              price: resistance,
              kind: "resistance",
              label: "Resistance",
              fromIndex: 0,
              toIndex: shownCount - 1,
            },
          ]}
          trade={levels}
          tradeEntryIndex={REVEAL_UNTIL - 1}
          height={400}
          ariaLabel="Entry simulator chart"
        />
        {phase !== "plan" ? (
          <>
            <ReplayControls
              playing={replay.playing}
              speed={replay.speed}
              onToggle={replay.toggle}
              onStepForward={replay.stepForward}
              onStepBack={replay.stepBack}
              onReset={() => {
                finishedRef.current = false;
                setPhase("running");
                setResult(null);
                replay.scrub(REVEAL_UNTIL - 1);
                replay.play();
              }}
              onSpeedChange={replay.setSpeed}
            />
            <Timeline length={candles.length} index={replay.index} onScrub={replay.scrub} />
          </>
        ) : null}
      </div>

      {phase === "plan" ? (
        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            className="bg-emerald-500 px-6 text-white hover:bg-emerald-400"
            onClick={() => place("long")}
          >
            LONG
          </Button>
          <Button
            type="button"
            className="bg-rose-500 px-6 text-white hover:bg-rose-400"
            onClick={() => place("short")}
          >
            SHORT
          </Button>
          <p className="text-xs text-white/45">
            System records entry, stop, and TP, then simulates forward candles.
          </p>
        </div>
      ) : null}

      {phase === "running" && levels ? (
        <LessonCard title="Trade armed" eyebrow={`${side?.toUpperCase()} · simulating`}>
          Entry {formatPrice(levels.entry)} · Stop {formatPrice(levels.stop)} · TP{" "}
          {formatPrice(levels.takeProfit)} · Planned {formatRr(riskReward(levels))}
        </LessonCard>
      ) : null}

      {phase === "done" && result ? (
        <div className="space-y-3">
          {result.outcome === "win" ? (
            <SuccessCard title="Trade succeeded">{result.explanation}</SuccessCard>
          ) : result.outcome === "loss" ? (
            <MistakeCard title="Trade failed">{result.explanation}</MistakeCard>
          ) : (
            <TipCard title="No clean hit">{result.explanation}</TipCard>
          )}
          <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Stat label="Exit" value={formatPrice(result.exit)} />
            <Stat label="RR realized" value={formatRr(result.rrAchieved)} />
            <Stat label="Side" value={result.side.toUpperCase()} />
            <Stat label="Outcome" value={result.outcome} />
          </dl>
          <Button type="button" variant="secondary" onClick={resetAll}>
            New chart
          </Button>
        </div>
      ) : null}
    </SectionShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2">
      <dt className="text-[11px] text-white/40">{label}</dt>
      <dd className="mt-0.5 text-sm font-semibold text-white">{value}</dd>
    </div>
  );
}

function evaluateTrade(
  trade: TradeLevels,
  tradeSide: EntrySide,
  series: ReturnType<typeof generateSimulatorSeries>,
): SimulatorResult {
  let outcome: SimulatorResult["outcome"] = "scratch";
  let exit = trade.entry;

  for (let i = REVEAL_UNTIL; i < series.length; i++) {
    const c = series[i];
    if (!c) continue;
    if (tradeSide === "long") {
      if (c.low <= trade.stop) {
        outcome = "loss";
        exit = trade.stop;
        break;
      }
      if (c.high >= trade.takeProfit) {
        outcome = "win";
        exit = trade.takeProfit;
        break;
      }
    } else {
      if (c.high >= trade.stop) {
        outcome = "loss";
        exit = trade.stop;
        break;
      }
      if (c.low <= trade.takeProfit) {
        outcome = "win";
        exit = trade.takeProfit;
        break;
      }
    }
    exit = c.close;
  }

  const rr =
    tradeSide === "long"
      ? (exit - trade.entry) / Math.abs(trade.entry - trade.stop)
      : (trade.entry - exit) / Math.abs(trade.entry - trade.stop);

  return {
    side: tradeSide,
    entry: trade.entry,
    stop: trade.stop,
    takeProfit: trade.takeProfit,
    exit,
    outcome,
    rrAchieved: rr,
    explanation: buildExplanation(tradeSide, outcome, series, trade),
  };
}

function buildExplanation(
  side: EntrySide,
  outcome: SimulatorResult["outcome"],
  series: ReturnType<typeof generateSimulatorSeries>,
  trade: TradeLevels,
): string {
  const lastVisible = series[REVEAL_UNTIL - 1];
  const trendUp =
    (series[27]?.close ?? 0) > (series[10]?.close ?? 0) &&
    (series[20]?.close ?? 0) > (series[5]?.close ?? 0);

  if (outcome === "win") {
    if (side === "long" && trendUp) {
      return "Long aligned with rising structure into the forward window — stop held and target liquidity was reached.";
    }
    if (side === "short" && !trendUp) {
      return "Short respected the softer structure. Price tagged your target before violating the stop.";
    }
    return "Your direction matched the path of least resistance after entry. Confirmation beat hope.";
  }

  if (outcome === "loss") {
    if (side === "long" && !trendUp) {
      return "Long faded a soft/bearish tape. Fighting structure often tags the stop first.";
    }
    if (side === "short" && trendUp) {
      return "Short leaned against higher lows. Continuation took the stop before any meaningful downside.";
    }
    return `Stop at ${formatPrice(trade.stop)} was hit before TP. Review whether location and confirmation were present at ${formatPrice(lastVisible?.close ?? trade.entry)}.`;
  }

  return "Neither stop nor target was cleanly tagged. In live trading this is often a time-stop or manage scenario — here it is a scratch for learning.";
}
