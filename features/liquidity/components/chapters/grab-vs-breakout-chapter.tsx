"use client";

import { useMemo } from "react";

import { useTimelinePlayer } from "../../hooks/use-timeline-player";
import {
  generateFakeBreakoutSeries,
  generateRealBreakoutSeries,
} from "../../utils/generate-candles";
import { LiquidityChart } from "../chart/liquidity-chart";
import { ContinueButton } from "../ui/continue-button";
import { GlassPanel } from "../ui/glass-panel";
import { GlowCard } from "../ui/glow-card";
import { LessonCard } from "../ui/lesson-card";
import { TimelinePlayer } from "../ui/timeline-player";

interface GrabVsBreakoutChapterProps {
  onContinue: () => void;
}

export function GrabVsBreakoutChapter({ onContinue }: GrabVsBreakoutChapterProps) {
  const real = useMemo(() => generateRealBreakoutSeries(), []);
  const fake = useMemo(() => generateFakeBreakoutSeries(), []);
  const length = Math.max(real.length, fake.length);
  const player = useTimelinePlayer({ length, intervalMs: 550, autoPlay: true });

  return (
    <LessonCard
      eyebrow="Chapter 8"
      title="Liquidity Grab vs Breakout"
      subtitle="Same look at first — different close and follow-through."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <div className="space-y-4">
        <div className="grid gap-4 lg:grid-cols-2">
          <GlowCard glow="green" className="space-y-2">
            <p className="text-xs font-medium tracking-wide text-[#4ADE80] uppercase">
              Left · Real breakout
            </p>
            <LiquidityChart
              candles={real}
              visibleCount={Math.min(player.index + 1, real.length)}
              activeIndex={Math.min(player.index, real.length - 1)}
              zones={[
                {
                  id: "real-lvl",
                  side: "buy",
                  priceHigh: 102.7,
                  priceLow: 102.2,
                  fromIndex: 2,
                  toIndex: Math.min(player.index, real.length - 1),
                  label: "Level",
                },
              ]}
              height={260}
              ariaLabel="Real breakout chart"
            />
            <p className="text-xs text-white/50">
              Holds above the level · expansion continues · closes accept higher prices.
            </p>
          </GlowCard>

          <GlowCard glow="amber" className="space-y-2">
            <p className="text-xs font-medium tracking-wide text-[#FACC15] uppercase">
              Right · Fake breakout
            </p>
            <LiquidityChart
              candles={fake}
              visibleCount={Math.min(player.index + 1, fake.length)}
              activeIndex={Math.min(player.index, fake.length - 1)}
              zones={[
                {
                  id: "fake-lvl",
                  side: "buy",
                  priceHigh: 102.7,
                  priceLow: 102.2,
                  fromIndex: 2,
                  toIndex: Math.min(player.index, fake.length - 1),
                  label: "Grab",
                  pulse: player.index >= 5,
                },
              ]}
              height={260}
              ariaLabel="Liquidity grab chart"
            />
            <p className="text-xs text-white/50">
              Wick through · close back inside · trapped breakout buyers become fuel.
            </p>
          </GlowCard>
        </div>

        <TimelinePlayer
          progress={player.progress}
          playing={player.playing}
          onPlay={player.play}
          onPause={player.pause}
          onRestart={player.restart}
          phaseLabel="Sync playback"
        />

        <GlassPanel>
          <ul className="grid gap-2 text-sm text-white/70 sm:grid-cols-2">
            <li>
              <span className="font-medium text-[#4ADE80]">Breakout:</span> displacement +
              acceptance beyond the level.
            </li>
            <li>
              <span className="font-medium text-[#FACC15]">Grab:</span> liquidity taken, then
              immediate rejection.
            </li>
          </ul>
        </GlassPanel>
      </div>
    </LessonCard>
  );
}
