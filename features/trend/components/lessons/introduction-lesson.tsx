"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { generateBullishTrend } from "../../utils/generate-trend-candles";
import { TrendChart } from "../chart/trend-chart";
import { ContinueButton } from "../ui/continue-button";
import { FloatingParticles } from "../ui/floating-particles";
import { GlowCard } from "../ui/glow-card";
import { ScrollIndicator } from "../ui/scroll-indicator";
import { TrendCard } from "../ui/trend-card";

interface IntroductionLessonProps {
  onContinue: () => void;
}

const GOALS = [
  "Bullish & bearish structure",
  "Range vs trend",
  "Pullback vs reversal",
  "EMA as a filter",
  "Multi-timeframe alignment",
] as const;

export function IntroductionLesson({ onContinue }: IntroductionLessonProps) {
  const reduced = useReducedMotion();
  const candles = generateBullishTrend();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#05070B]">
      <FloatingParticles />
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <TrendChart
          candles={candles}
          lines={[
            {
              id: "hero-tl",
              fromIndex: 1,
              fromPrice: 100.4,
              toIndex: 9,
              toPrice: 111.6,
              tone: "accent",
            },
          ]}
          height={440}
          className="border-0 bg-transparent"
          showGrid
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/85 to-[#05070B]/30" />

      <div className="relative z-10 flex flex-col gap-8 p-6 sm:p-10">
        <TrendCard
          eyebrow="Crypto Futures Academy · Trend Module"
          title="Understanding Market Trends"
          subtitle="The trend is your filter. Not your prediction."
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GOALS.map((goal, i) => (
              <motion.div
                key={goal}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduced ? 0 : 0.07 * i, duration: reduced ? 0 : 0.35 }}
              >
                <GlowCard glow="none" className="border-white/5 bg-white/[0.03] py-3">
                  <p className="text-sm text-white/75">{goal}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </TrendCard>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <ContinueButton onClick={onContinue} label="Begin" />
            <p className="text-[11px] text-white/30">
              Simulated charts · educational only · not financial advice
            </p>
          </div>
          <ScrollIndicator />
        </div>
      </div>
    </div>
  );
}
