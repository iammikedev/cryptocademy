"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { JOURNAL_CHART } from "@/features/journal/components/chart-theme";
import { GlassCard } from "@/features/journal/components/glass-card";
import { formatUsd } from "@/features/journal/lib/format";
import type { BucketStat } from "@/features/journal/lib/statistics";

interface PnlChartProps {
  title: string;
  description?: string;
  data: BucketStat[];
}

export function PnlChart({ title, description, data }: PnlChartProps) {
  return (
    <GlassCard hover={false} className="space-y-3">
      <div>
        <h3 className="text-sm font-medium">{title}</h3>
        {description ? <p className="text-xs text-muted-foreground">{description}</p> : null}
      </div>
      {data.length === 0 ? (
        <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
          No PnL buckets yet.
        </div>
      ) : (
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={JOURNAL_CHART.grid} strokeDasharray="3 3" opacity={0.35} />
              <XAxis dataKey="label" tick={{ fill: JOURNAL_CHART.axis, fontSize: 10 }} minTickGap={16} />
              <YAxis tick={{ fill: JOURNAL_CHART.axis, fontSize: 11 }} width={48} />
              <Tooltip
                contentStyle={{
                  background: JOURNAL_CHART.tooltipBg,
                  border: `1px solid ${JOURNAL_CHART.tooltipBorder}`,
                  borderRadius: 12,
                }}
                formatter={(value) => [formatUsd(Number(value), { signed: true }), "Net PnL"]}
              />
              <Bar dataKey="netPnL" radius={[6, 6, 0, 0]} isAnimationActive>
                {data.map((entry) => (
                  <Cell
                    key={entry.key}
                    fill={entry.netPnL >= 0 ? JOURNAL_CHART.profit : JOURNAL_CHART.loss}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </GlassCard>
  );
}
