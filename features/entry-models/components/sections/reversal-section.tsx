"use client";

import { useMemo } from "react";

import { useChartReplay } from "../../hooks/use-chart-replay";
import type { ChartLabel } from "../../types";
import { generateReversal } from "../../utils/generate-candles";
import {
  MistakeCard,
  SuccessCard,
  TipCard,
  WarningCard,
} from "../academy/lesson-cards";
import { SectionShell } from "../academy/section-shell";
import { ReplayControls } from "../trading/replay-controls";
import { Timeline } from "../trading/timeline";
import { TradingChart } from "../trading/trading-chart";

export function ReversalSection() {
  const candles = useMemo(() => generateReversal(), []);
  const replay = useChartReplay({ length: candles.length, autoplay: true });

  const labels: ChartLabel[] = useMemo(() => {
    const out: ChartLabel[] = [];
    candles.forEach((c, i) => {
      if (!c.label || i > replay.index) return;
      out.push({
        id: `rv-${i}`,
        text: c.label,
        index: i,
        price: c.label === "Sweep" ? c.low : c.high,
        tone:
          c.label === "Sweep"
            ? "warning"
            : c.label === "Reversal" || c.label === "Engulfing"
              ? "bullish"
              : "neutral",
      });
    });
    return out;
  }, [candles, replay.index]);

  return (
    <SectionShell
      id="reversal"
      eyebrow="Model 3 · Advanced"
      title="Reversal"
      subtitle="Never buy because price is low. Buy because structure changed — sweep, reclaim, confirmation."
    >
      <div className="space-y-3">
        <TradingChart
          candles={candles}
          visibleCount={replay.index + 1}
          labels={labels}
          showEma
          emaPeriod={6}
          height={360}
          ariaLabel="Reversal educational chart"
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

      <div className="grid gap-3 md:grid-cols-2">
        <MistakeCard title="Retail trap">
          “It looks cheap.” Cheap in a downtrend is often cheaper tomorrow.
        </MistakeCard>
        <SuccessCard title="Structure change">
          Downtrend → liquidity sweep → hammer → bullish engulfing → trend reversal evidence.
        </SuccessCard>
      </div>

      <WarningCard title="Hardest model">
        Reversals fight momentum. Require cleaner confirmation and usually wider risk awareness.
      </WarningCard>
      <TipCard title="Mantra">
        Price being low is not a signal. Structure flipping is.
      </TipCard>
    </SectionShell>
  );
}
