"use client";

import { GlassCard } from "@/features/journal/components/glass-card";
import { formatUsd } from "@/features/journal/lib/format";
import type { MistakeStat } from "@/features/journal/lib/statistics";
import { TRADE_MISTAKES } from "@/features/journal/types/trade";
import { cn } from "@/lib/utils";

interface MistakeAnalysisProps {
  mistakes: MistakeStat[];
}

const DESCRIPTIONS: Record<(typeof TRADE_MISTAKES)[number], string> = {
  Overtrading: "Too many low-quality attempts in one session",
  FOMO: "Chasing after the move already happened",
  "Revenge Trading": "Re-entering to recover a loss",
  "Moving Stop": "Widening invalidation after entry",
  "No Stop": "Trade without a hard invalidation",
  "Early Exit": "Cutting winners before plan",
  "Late Entry": "Entering after optimal location",
  "Oversized Position": "Risk above plan",
  "Counter Trend": "Fighting higher-timeframe structure",
};

export function MistakeAnalysis({ mistakes }: MistakeAnalysisProps) {
  const byKey = new Map(mistakes.map((item) => [item.mistake, item]));

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {TRADE_MISTAKES.map((mistake) => {
        const stat = byKey.get(mistake);
        const cost = stat?.cost ?? 0;
        return (
          <GlassCard
            key={mistake}
            className={cn("space-y-3", stat && stat.occurrences > 0 && "border-rose-500/20")}
          >
            <div>
              <h3 className="text-base font-medium">{mistake}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{DESCRIPTIONS[mistake]}</p>
            </div>
            <dl className="grid grid-cols-3 gap-2 text-sm">
              <div>
                <dt className="text-xs text-muted-foreground">Occurs</dt>
                <dd className="font-semibold tabular-nums">{stat?.occurrences ?? 0}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Cost</dt>
                <dd className="font-semibold tabular-nums text-[var(--badge-loss)]">
                  {formatUsd(Math.abs(cost))}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Avg loss</dt>
                <dd className="font-semibold tabular-nums">
                  {stat ? formatUsd(Math.abs(stat.averageLoss)) : "—"}
                </dd>
              </div>
            </dl>
          </GlassCard>
        );
      })}
    </div>
  );
}
