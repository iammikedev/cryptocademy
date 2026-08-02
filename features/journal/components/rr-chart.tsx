"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { JOURNAL_CHART } from "@/features/journal/components/chart-theme";
import { GlassCard } from "@/features/journal/components/glass-card";
import type { BucketStat } from "@/features/journal/lib/statistics";

interface RrChartProps {
  data: BucketStat[];
}

export function RrChart({ data }: RrChartProps) {
  return (
    <GlassCard hover={false} className="space-y-3">
      <div>
        <h3 className="text-sm font-medium">RR distribution</h3>
        <p className="text-xs text-muted-foreground">Where your planned payoff clusters</p>
      </div>
      {data.length === 0 ? (
        <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
          No RR data yet.
        </div>
      ) : (
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid stroke={JOURNAL_CHART.grid} strokeDasharray="3 3" opacity={0.35} />
              <XAxis dataKey="label" tick={{ fill: JOURNAL_CHART.axis, fontSize: 11 }} />
              <YAxis tick={{ fill: JOURNAL_CHART.axis, fontSize: 11 }} width={32} />
              <Tooltip
                contentStyle={{
                  background: JOURNAL_CHART.tooltipBg,
                  border: `1px solid ${JOURNAL_CHART.tooltipBorder}`,
                  borderRadius: 12,
                }}
              />
              <Bar dataKey="trades" fill={JOURNAL_CHART.accent} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </GlassCard>
  );
}
