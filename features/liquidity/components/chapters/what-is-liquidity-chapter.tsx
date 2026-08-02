"use client";

import { motion } from "motion/react";
import { ArrowDownUp, Layers, ShoppingCart, Store } from "lucide-react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { useTimelinePlayer } from "../../hooks/use-timeline-player";
import { generateSweepRangeSeries } from "../../utils/generate-candles";
import { LiquidityChart } from "../chart/liquidity-chart";
import { ContinueButton } from "../ui/continue-button";
import { GlassPanel } from "../ui/glass-panel";
import { GlowCard } from "../ui/glow-card";
import { LessonCard } from "../ui/lesson-card";
import { TimelinePlayer } from "../ui/timeline-player";

interface WhatIsLiquidityChapterProps {
  onContinue: () => void;
}

const BEATS = [
  { title: "Buyers", cue: "Demand lifts price toward resting offers." },
  { title: "Sellers", cue: "Supply appears where inventory waits." },
  { title: "Orders", cue: "Stops & limits pool at obvious levels." },
  { title: "Volume", cue: "Fills happen where the other side exists." },
] as const;

export function WhatIsLiquidityChapter({ onContinue }: WhatIsLiquidityChapterProps) {
  const reduced = useReducedMotion();
  const candles = generateSweepRangeSeries();
  const player = useTimelinePlayer({ length: candles.length, intervalMs: 450, autoPlay: true });

  const beat = BEATS[Math.min(Math.floor(player.progress * BEATS.length), BEATS.length - 1)]!;

  return (
    <LessonCard
      eyebrow="Chapter 1"
      title="What is Liquidity"
      subtitle="Liquidity is fuel: resting orders price can trade against."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-3">
          <LiquidityChart
            candles={candles}
            visibleCount={player.index + 1}
            activeIndex={player.index}
            zones={[
              {
                id: "w1-pool",
                side: "buy",
                priceHigh: 103.2,
                priceLow: 102.6,
                fromIndex: 2,
                toIndex: Math.min(player.index, candles.length - 1),
                label: "Order cluster",
                pulse: true,
              },
            ]}
            height={300}
            ariaLabel="Liquidity concept chart"
          />
          <TimelinePlayer
            progress={player.progress}
            playing={player.playing}
            onPlay={player.play}
            onPause={player.pause}
            onRestart={player.restart}
            phaseLabel={beat.title}
          />
        </div>

        <div className="flex flex-col gap-3">
          <GlassPanel>
            <p className="text-xs text-white/40 uppercase tracking-wide">Right now</p>
            <p className="mt-1 text-lg font-semibold text-white">{beat.title}</p>
            <p className="mt-1 text-sm text-white/55">{beat.cue}</p>
          </GlassPanel>

          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: ShoppingCart, label: "Buyers", tone: "green" as const },
              { icon: Store, label: "Sellers", tone: "blue" as const },
              { icon: Layers, label: "Orders", tone: "amber" as const },
              { icon: ArrowDownUp, label: "Volume", tone: "amber" as const },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={reduced ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: reduced ? 0 : i * 0.06 }}
              >
                <GlowCard glow={item.tone} className="flex items-center gap-2 py-3">
                  <item.icon className="size-4 text-white/70" aria-hidden />
                  <span className="text-sm font-medium text-white/85">{item.label}</span>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </LessonCard>
  );
}
