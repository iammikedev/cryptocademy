"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GlassCard } from "@/features/journal/components/glass-card";
import { formatRr, formatUsd } from "@/features/journal/lib/format";
import type { Trade } from "@/features/journal/types/trade";

interface CompareTradesProps {
  trades: Trade[];
  selected: readonly [Trade | null, Trade | null];
  onSelect: (slot: 0 | 1, id: string | null) => void;
}

function Side({ trade }: { trade: Trade | null }) {
  if (!trade) {
    return <p className="text-sm text-muted-foreground">Select a trade to compare</p>;
  }

  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between gap-2">
        <dt className="text-muted-foreground">Pair</dt>
        <dd className="font-medium">
          {trade.coin} {trade.direction}
        </dd>
      </div>
      <div className="flex justify-between gap-2">
        <dt className="text-muted-foreground">Setup</dt>
        <dd>{trade.setup}</dd>
      </div>
      <div className="flex justify-between gap-2">
        <dt className="text-muted-foreground">Grade</dt>
        <dd>{trade.grade}</dd>
      </div>
      <div className="flex justify-between gap-2">
        <dt className="text-muted-foreground">RR</dt>
        <dd className="tabular-nums">{formatRr(trade.rewardRiskRatio)}</dd>
      </div>
      <div className="flex justify-between gap-2">
        <dt className="text-muted-foreground">Net PnL</dt>
        <dd className={trade.netPnL >= 0 ? "text-[var(--badge-profit)]" : "text-[var(--badge-loss)]"}>
          {formatUsd(trade.netPnL, { signed: true })}
        </dd>
      </div>
      <div className="flex justify-between gap-2">
        <dt className="text-muted-foreground">Emotion</dt>
        <dd>
          {trade.emotionBefore} → {trade.emotionAfter}
        </dd>
      </div>
      <div className="flex justify-between gap-2">
        <dt className="text-muted-foreground">Mistakes</dt>
        <dd className="text-right">{trade.mistakes.join(", ") || "None"}</dd>
      </div>
    </dl>
  );
}

export function CompareTrades({ trades, selected, onSelect }: CompareTradesProps) {
  return (
    <GlassCard hover={false} className="space-y-4">
      <div>
        <h3 className="text-sm font-medium">Compare two trades</h3>
        <p className="text-xs text-muted-foreground">Spot process differences side by side</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {([0, 1] as const).map((slot) => (
          <div key={slot} className="space-y-3 rounded-xl border border-white/8 p-3">
            <Select
              value={selected[slot]?.id ?? "none"}
              onValueChange={(value) => onSelect(slot, value === "none" ? null : value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select trade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                {trades.map((trade) => (
                  <SelectItem key={trade.id} value={trade.id}>
                    {trade.date} · {trade.coin} · {formatUsd(trade.netPnL, { signed: true })}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Side trade={selected[slot]} />
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
