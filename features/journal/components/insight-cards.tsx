"use client";

import { GlassCard } from "@/features/journal/components/glass-card";
import type { AnalyticsInsights } from "@/features/journal/lib/statistics";

interface InsightCardsProps {
  insights: AnalyticsInsights;
}

const SCORE_LABELS = [
  ["psychologyScore", "Psychology"],
  ["consistencyScore", "Consistency"],
  ["riskDisciplineScore", "Risk discipline"],
] as const;

export function InsightCards({ insights }: InsightCardsProps) {
  const rows: [string, string | number | null][] = [
    ["Most profitable setup", insights.mostProfitableSetup],
    ["Least profitable setup", insights.leastProfitableSetup],
    ["Best coin", insights.mostProfitableCoin],
    ["Worst coin", insights.worstCoin],
    ["Avg winning streak", insights.averageWinningStreak],
    ["Avg losing streak", insights.averageLosingStreak],
    ["Best weekday", insights.bestWeekday],
    ["Worst weekday", insights.worstWeekday],
    ["Best timeframe", insights.bestTimeframe],
    ["Worst timeframe", insights.worstTimeframe],
    ["Most common mistake", insights.mostCommonMistake],
    ["Most common emotion", insights.mostCommonEmotion],
    ["Avg confidence", insights.averageConfidence],
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        {SCORE_LABELS.map(([key, label]) => (
          <GlassCard key={key} className="space-y-2">
            <p className="text-xs tracking-wide text-muted-foreground uppercase">{label}</p>
            <p className="text-3xl font-semibold tabular-nums">{insights[key]}</p>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500/80 to-emerald-400/80"
                style={{ width: `${Math.min(100, insights[key])}%` }}
              />
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {rows.map(([label, value]) => (
          <GlassCard key={label} className="space-y-1 p-4">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="text-sm font-medium">{value ?? "—"}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
