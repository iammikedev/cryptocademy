"use client";

import { GlassCard } from "@/features/journal/components/glass-card";
import { formatPercent, formatRr, formatUsd } from "@/features/journal/lib/format";
import type { SetupStat } from "@/features/journal/lib/statistics";
import { TRADE_SETUPS } from "@/features/journal/types/trade";
import { cn } from "@/lib/utils";

interface SetupAnalysisProps {
  setups: SetupStat[];
}

export function SetupAnalysis({ setups }: SetupAnalysisProps) {
  const byKey = new Map(setups.map((setup) => [setup.setup, setup]));

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {TRADE_SETUPS.map((name) => {
        const setup = byKey.get(name);
        return (
          <GlassCard key={name} className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base font-medium">{name}</h3>
              <span
                className={cn(
                  "text-sm font-semibold tabular-nums",
                  (setup?.netPnL ?? 0) >= 0 ? "text-[var(--badge-profit)]" : "text-[var(--badge-loss)]",
                )}
              >
                {setup ? formatUsd(setup.netPnL, { signed: true }) : "—"}
              </span>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-xs text-muted-foreground">Win rate</dt>
                <dd className="font-medium tabular-nums">{setup ? formatPercent(setup.winRate) : "—"}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Avg RR</dt>
                <dd className="font-medium tabular-nums">{setup ? formatRr(setup.averageRr) : "—"}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Trades</dt>
                <dd className="font-medium tabular-nums">{setup?.trades ?? 0}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Best month</dt>
                <dd className="font-medium">{setup?.bestMonth ?? "—"}</dd>
              </div>
            </dl>
          </GlassCard>
        );
      })}
    </div>
  );
}
