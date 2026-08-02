"use client";

import { useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { useTrendStore } from "../../stores/trend-store";
import type { ChartMode } from "../../types";
import {
  bearishSwings,
  bullishSwings,
  generateBearishTrend,
  generateBullishTrend,
  generateRangeMarket,
} from "../../utils/generate-trend-candles";
import { TrendChart } from "../chart/trend-chart";
import { ContinueButton } from "../ui/continue-button";
import { TrendCard } from "../ui/trend-card";

interface WhatIsTrendLessonProps {
  onContinue: () => void;
}

const MODES: Array<{ id: ChartMode; label: string }> = [
  { id: "bullish", label: "Bullish" },
  { id: "bearish", label: "Bearish" },
  { id: "range", label: "Range" },
];

export function WhatIsTrendLesson({ onContinue }: WhatIsTrendLessonProps) {
  const reduced = useReducedMotion();
  const chartMode = useTrendStore((s) => s.chartMode);
  const setChartMode = useTrendStore((s) => s.setChartMode);
  const mode: ChartMode =
    chartMode === "bullish" || chartMode === "bearish" || chartMode === "range"
      ? chartMode
      : "bullish";

  const view = useMemo(() => {
    if (mode === "bearish") {
      return {
        candles: generateBearishTrend(),
        swings: bearishSwings(),
        lines: [
          {
            id: "bear-tl",
            fromIndex: 0,
            fromPrice: 112.5,
            toIndex: 9,
            toPrice: 99.8,
            tone: "bearish" as const,
          },
        ],
        zones: [],
        blurb: "Lower highs + lower lows. Sellers remain in control.",
      };
    }
    if (mode === "range") {
      return {
        candles: generateRangeMarket(),
        swings: [],
        lines: [],
        zones: [
          {
            id: "res",
            priceHigh: 103.6,
            priceLow: 103.1,
            fromIndex: 0,
            toIndex: 11,
            tone: "resistance" as const,
            label: "Resistance",
          },
          {
            id: "sup",
            priceHigh: 100.2,
            priceLow: 99.6,
            fromIndex: 0,
            toIndex: 11,
            tone: "support" as const,
            label: "Support",
          },
        ],
        blurb: "Price oscillates between support and resistance. No staircase.",
      };
    }
    return {
      candles: generateBullishTrend(),
      swings: bullishSwings(),
      lines: [
        {
          id: "bull-tl",
          fromIndex: 0,
          fromPrice: 99.5,
          toIndex: 9,
          toPrice: 111.2,
          tone: "bullish" as const,
        },
      ],
      zones: [],
      blurb: "Higher highs + higher lows. Buyers remain in control.",
    };
  }, [mode]);

  return (
    <TrendCard
      eyebrow="Lesson 01"
      title="What Is a Trend"
      subtitle="Click a regime. Watch structure rewrite the chart."
      footer={<ContinueButton onClick={onContinue} />}
    >
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Trend regimes">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={mode === m.id}
            onClick={() => setChartMode(m.id)}
            className={cn(
              "rounded-xl border px-4 py-2 text-sm font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tr-accent)]/40",
              mode === m.id
                ? "border-[var(--tr-accent)]/40 bg-[var(--tr-accent)]/15 text-white"
                : "border-white/10 bg-white/[0.03] text-white/60 hover:text-white",
            )}
          >
            {m.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: reduced ? 0 : 0.3 }}
          className="mt-4 space-y-3"
        >
          <TrendChart
            candles={view.candles}
            swings={view.swings}
            lines={view.lines}
            zones={view.zones}
            labels={
              mode === "range"
                ? [
                    {
                      id: "r-label",
                      index: 5,
                      price: 103.8,
                      text: "Resistance",
                      tone: "bearish",
                    },
                    {
                      id: "s-label",
                      index: 5,
                      price: 99.4,
                      text: "Support",
                      tone: "bullish",
                    },
                  ]
                : []
            }
            height={300}
            ariaLabel={`${mode} trend demonstration chart`}
          />
          <p className="text-sm text-white/60">{view.blurb}</p>
        </motion.div>
      </AnimatePresence>
    </TrendCard>
  );
}
