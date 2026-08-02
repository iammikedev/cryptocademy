"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { JOURNAL_CHART } from "@/features/journal/components/chart-theme";
import { GlassCard } from "@/features/journal/components/glass-card";
import { formatUsd } from "@/features/journal/lib/format";
import type { EquityPoint } from "@/features/journal/lib/statistics";

interface EquityCurveProps {
  points: EquityPoint[];
}

export function EquityCurve({ points }: EquityCurveProps) {
  const trendingUp =
    points.length > 1 ? (points[points.length - 1]?.equity ?? 0) >= (points[0]?.equity ?? 0) : true;
  const stroke = trendingUp ? JOURNAL_CHART.profit : JOURNAL_CHART.loss;

  return (
    <GlassCard hover={false} className="space-y-3">
      <div>
        <h3 className="text-sm font-medium">Equity curve</h3>
        <p className="text-xs text-muted-foreground">Simulated account equity from journaled trades</p>
      </div>
      {points.length === 0 ? (
        <div className="flex h-56 items-center justify-center text-sm text-muted-foreground">
          Log trades to animate your equity path.
        </div>
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={points} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="equityFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={stroke} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={stroke} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={JOURNAL_CHART.grid} strokeDasharray="3 3" opacity={0.35} />
              <XAxis dataKey="date" tick={{ fill: JOURNAL_CHART.axis, fontSize: 11 }} minTickGap={24} />
              <YAxis
                tick={{ fill: JOURNAL_CHART.axis, fontSize: 11 }}
                tickFormatter={(value: number) => `$${Math.round(value / 1000)}k`}
                width={48}
              />
              <Tooltip
                contentStyle={{
                  background: JOURNAL_CHART.tooltipBg,
                  border: `1px solid ${JOURNAL_CHART.tooltipBorder}`,
                  borderRadius: 12,
                }}
                formatter={(value) => [formatUsd(Number(value)), "Equity"]}
              />
              <Area
                type="monotone"
                dataKey="equity"
                stroke={stroke}
                fill="url(#equityFill)"
                strokeWidth={2}
                isAnimationActive
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </GlassCard>
  );
}
