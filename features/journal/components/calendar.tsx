"use client";

import { useMemo, useState } from "react";

import { GlassCard } from "@/features/journal/components/glass-card";
import { formatUsd } from "@/features/journal/lib/format";
import type { CalendarDay } from "@/features/journal/lib/statistics";
import { cn } from "@/lib/utils";

interface CalendarProps {
  days: CalendarDay[];
  onSelectTrade?: (tradeId: string) => void;
}

function intensityClass(netPnL: number): string {
  if (netPnL > 200) return "bg-emerald-500/80";
  if (netPnL > 80) return "bg-emerald-500/55";
  if (netPnL > 0) return "bg-emerald-500/30";
  if (netPnL < -200) return "bg-rose-500/80";
  if (netPnL < -80) return "bg-rose-500/55";
  if (netPnL < 0) return "bg-rose-500/30";
  return "bg-white/5";
}

export function JournalCalendar({ days, onSelectTrade }: CalendarProps) {
  const [hoverDate, setHoverDate] = useState<string | null>(null);

  const dayMap = useMemo(() => new Map(days.map((day) => [day.date, day])), [days]);

  const range = useMemo(() => {
    const today = new Date();
    const start = new Date(today);
    start.setDate(today.getDate() - 119);
    start.setHours(12, 0, 0, 0);
    const cells: string[] = [];
    for (let i = 0; i < 120; i += 1) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      cells.push(d.toISOString().slice(0, 10));
    }
    return cells;
  }, []);

  const hoverDay = hoverDate ? dayMap.get(hoverDate) : null;

  return (
    <GlassCard hover={false} className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-sm font-medium">PnL heatmap</h3>
          <p className="text-xs text-muted-foreground">GitHub-style calendar — green profit, red loss</p>
        </div>
        {hoverDay ? (
          <div className="rounded-xl border border-white/8 bg-black/20 px-3 py-2 text-xs">
            <p className="font-medium">{hoverDay.date}</p>
            <p className={hoverDay.netPnL >= 0 ? "text-[var(--badge-profit)]" : "text-[var(--badge-loss)]"}>
              {formatUsd(hoverDay.netPnL, { signed: true })} · {hoverDay.tradeCount} trades
            </p>
          </div>
        ) : null}
      </div>

      <div
        className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto pb-1"
        role="img"
        aria-label="Daily profit and loss heatmap"
      >
        {range.map((date) => {
          const day = dayMap.get(date);
          const pnl = day?.netPnL ?? 0;
          return (
            <button
              key={date}
              type="button"
              title={day ? `${date}: ${formatUsd(pnl, { signed: true })}` : `${date}: no trades`}
              onMouseEnter={() => setHoverDate(date)}
              onFocus={() => setHoverDate(date)}
              onClick={() => {
                const first = day?.trades[0];
                if (first && onSelectTrade) onSelectTrade(first.id);
              }}
              className={cn(
                "size-3.5 rounded-sm transition-transform hover:scale-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                day ? intensityClass(pnl) : "bg-white/[0.04]",
              )}
            />
          );
        })}
      </div>

      {hoverDay && hoverDay.trades.length > 0 ? (
        <ul className="space-y-1.5 border-t border-white/6 pt-3 text-xs">
          {hoverDay.trades.map((trade) => (
            <li key={trade.id} className="flex items-center justify-between gap-2 text-muted-foreground">
              <button
                type="button"
                className="text-left text-foreground hover:underline"
                onClick={() => onSelectTrade?.(trade.id)}
              >
                {trade.coin} {trade.direction} · {trade.setup}
              </button>
              <span className={trade.netPnL >= 0 ? "text-[var(--badge-profit)]" : "text-[var(--badge-loss)]"}>
                {formatUsd(trade.netPnL, { signed: true })}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </GlassCard>
  );
}
