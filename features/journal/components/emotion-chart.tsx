"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { JOURNAL_CHART } from "@/features/journal/components/chart-theme";
import { GlassCard } from "@/features/journal/components/glass-card";
import type { EmotionStat } from "@/features/journal/lib/statistics";

interface EmotionChartProps {
  data: EmotionStat[];
}

export function EmotionChart({ data }: EmotionChartProps) {
  return (
    <GlassCard hover={false} className="space-y-3">
      <div>
        <h3 className="text-sm font-medium">Emotion vs win rate</h3>
        <p className="text-xs text-muted-foreground">Pre-trade emotion correlated with outcomes</p>
      </div>
      {data.length === 0 ? (
        <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
          Emotion data appears after you journal trades.
        </div>
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid stroke={JOURNAL_CHART.grid} strokeDasharray="3 3" opacity={0.35} />
              <XAxis dataKey="emotion" tick={{ fill: JOURNAL_CHART.axis, fontSize: 11 }} />
              <YAxis yAxisId="left" tick={{ fill: JOURNAL_CHART.axis, fontSize: 11 }} width={36} />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fill: JOURNAL_CHART.axis, fontSize: 11 }}
                width={36}
              />
              <Tooltip
                contentStyle={{
                  background: JOURNAL_CHART.tooltipBg,
                  border: `1px solid ${JOURNAL_CHART.tooltipBorder}`,
                  borderRadius: 12,
                }}
              />
              <Legend />
              <Bar yAxisId="left" dataKey="winRate" name="Win rate %" fill={JOURNAL_CHART.profit} radius={[6, 6, 0, 0]} />
              <Bar yAxisId="right" dataKey="count" name="Trades" fill={JOURNAL_CHART.accent} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </GlassCard>
  );
}
