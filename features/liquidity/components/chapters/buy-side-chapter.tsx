"use client";

import { useMemo } from "react";

import { useTimelinePlayer } from "../../hooks/use-timeline-player";
import { generateBuySideSeries } from "../../utils/generate-candles";
import { LiquidityChart } from "../chart/liquidity-chart";
import { ContinueButton } from "../ui/continue-button";
import { GlassPanel } from "../ui/glass-panel";
import { InstitutionTrader } from "../ui/institution-trader";
import { LessonCard } from "../ui/lesson-card";
import { RetailTrader } from "../ui/retail-trader";
import { TimelinePlayer } from "../ui/timeline-player";

interface BuySideChapterProps {
  onContinue: () => void;
}

const PHASES = [
  "Higher highs build the ladder",
  "Equal highs stack buy-side liquidity",
  "Retail buys the breakout",
  "Stops rest above the highs",
  "Large players push into the pool",
  "Stops trigger — liquidity collected",
  "Price reverses lower",
] as const;

export function BuySideChapter({ onContinue }: BuySideChapterProps) {
  const candles = useMemo(() => generateBuySideSeries(), []);
  const player = useTimelinePlayer({ length: candles.length, intervalMs: 650, autoPlay: true });

  const phaseIndex = Math.min(
    Math.floor(player.progress * PHASES.length),
    PHASES.length - 1,
  );
  const showEqual = player.index >= 7;
  const showStops = player.index >= 7;
  const triggered = player.index >= 9;
  const reversing = player.index >= 10;

  return (
    <LessonCard
      eyebrow="Chapter 2"
      title="Buy-side Liquidity"
      subtitle="Above highs: short stops + breakout buy-stops."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <RetailTrader emotion={player.index >= 8 ? "fomo" : "neutral"} />
          <InstitutionTrader
            action={triggered ? (reversing ? "entering" : "collecting") : "collecting"}
          />
        </div>

        <LiquidityChart
          candles={candles}
          visibleCount={player.index + 1}
          activeIndex={player.index}
          zones={
            showEqual
              ? [
                  {
                    id: "bsl",
                    side: "buy",
                    priceHigh: 110.4,
                    priceLow: 109.6,
                    fromIndex: 6,
                    toIndex: Math.min(player.index, 10),
                    label: "Buy-side LQ",
                    pulse: !triggered || reversing,
                  },
                ]
              : []
          }
          stops={
            showStops
              ? [
                  {
                    id: "sl-1",
                    side: "buy",
                    price: 110.1,
                    index: 7,
                    triggered,
                  },
                  {
                    id: "sl-2",
                    side: "buy",
                    price: 110.3,
                    index: 8,
                    triggered,
                  },
                ]
              : []
          }
          labels={[
            ...(player.index >= 3
              ? [{ id: "hh1", text: "HH", index: 3, price: 107, tone: "bullish" as const }]
              : []),
            ...(player.index >= 5
              ? [{ id: "hh2", text: "HH", index: 5, price: 109.5, tone: "bullish" as const }]
              : []),
            ...(showEqual
              ? [{ id: "eq", text: "EQH", index: 7, price: 110.2, tone: "liquidity" as const }]
              : []),
          ]}
          arrows={
            reversing
              ? [
                  {
                    id: "rev",
                    fromIndex: 9,
                    fromPrice: 111.5,
                    toIndex: 12,
                    toPrice: 104.5,
                    tone: "bearish",
                  },
                ]
              : []
          }
          height={340}
        />

        <TimelinePlayer
          progress={player.progress}
          playing={player.playing}
          onPlay={player.play}
          onPause={player.pause}
          onRestart={player.restart}
          phaseLabel={PHASES[phaseIndex]}
        />

        <GlassPanel>
          <p className="text-sm text-white/70">
            Retail sees breakout. Institutions see a pool of buy-side liquidity to sell into —
            then price often fades.
          </p>
        </GlassPanel>
      </div>
    </LessonCard>
  );
}
