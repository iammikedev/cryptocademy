"use client";

import { useMemo } from "react";

import { useTimelinePlayer } from "../../hooks/use-timeline-player";
import { generateSellSideSeries } from "../../utils/generate-candles";
import { LiquidityChart } from "../chart/liquidity-chart";
import { ContinueButton } from "../ui/continue-button";
import { GlassPanel } from "../ui/glass-panel";
import { InstitutionTrader } from "../ui/institution-trader";
import { LessonCard } from "../ui/lesson-card";
import { RetailTrader } from "../ui/retail-trader";
import { TimelinePlayer } from "../ui/timeline-player";

interface SellSideChapterProps {
  onContinue: () => void;
}

const PHASES = [
  "Lower lows build the decline",
  "Equal lows stack sell-side liquidity",
  "Fear puts stops under support",
  "Price probes the lows",
  "Sweep takes the sell-side pool",
  "Institutions absorb & reverse",
  "Relief rally begins",
] as const;

export function SellSideChapter({ onContinue }: SellSideChapterProps) {
  const candles = useMemo(() => generateSellSideSeries(), []);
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
      eyebrow="Chapter 3"
      title="Sell-side Liquidity"
      subtitle="Below lows: long stops + breakdown sell-stops."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <RetailTrader emotion={player.index >= 7 ? "fear" : "neutral"} />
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
                    id: "ssl",
                    side: "sell",
                    priceHigh: 101.1,
                    priceLow: 100.2,
                    fromIndex: 6,
                    toIndex: Math.min(player.index, 10),
                    label: "Sell-side LQ",
                    pulse: !triggered || reversing,
                  },
                ]
              : []
          }
          stops={
            showStops
              ? [
                  {
                    id: "sl-a",
                    side: "sell",
                    price: 100.4,
                    index: 7,
                    triggered,
                  },
                  {
                    id: "sl-b",
                    side: "sell",
                    price: 100.25,
                    index: 8,
                    triggered,
                  },
                ]
              : []
          }
          labels={[
            ...(player.index >= 3
              ? [{ id: "ll1", text: "LL", index: 3, price: 103.4, tone: "bearish" as const }]
              : []),
            ...(player.index >= 5
              ? [{ id: "ll2", text: "LL", index: 5, price: 101.5, tone: "bearish" as const }]
              : []),
            ...(showEqual
              ? [{ id: "eql", text: "EQL", index: 7, price: 100.3, tone: "liquidity" as const }]
              : []),
          ]}
          arrows={
            reversing
              ? [
                  {
                    id: "bounce",
                    fromIndex: 9,
                    fromPrice: 98.6,
                    toIndex: 12,
                    toPrice: 105,
                    tone: "bullish",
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
            Fear parks stops under support. That cluster is sell-side liquidity — often the fuel
            for a sharp reversal once taken.
          </p>
        </GlassPanel>
      </div>
    </LessonCard>
  );
}
