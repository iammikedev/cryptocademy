"use client";

import { Pin, Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/features/journal/components/glass-card";
import { formatPrice, formatRr, formatUsd } from "@/features/journal/lib/format";
import type { Trade } from "@/features/journal/types/trade";
import { cn } from "@/lib/utils";

interface TradeCardProps {
  trade: Trade;
  onSelect?: (id: string) => void;
  onToggleFavorite?: (id: string) => void;
  onTogglePinned?: (id: string) => void;
}

export function TradeCard({ trade, onSelect, onToggleFavorite, onTogglePinned }: TradeCardProps) {
  return (
    <GlassCard className="space-y-3 p-4" onClick={() => onSelect?.(trade.id)}>
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-base font-semibold tracking-tight">{trade.coin}</p>
            <Badge variant={trade.direction === "Long" ? "long" : "short"}>{trade.direction}</Badge>
            <Badge variant="outline">{trade.grade}</Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            {trade.date} · {trade.timeframe} · {trade.setup}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={trade.favorite ? "Unfavorite trade" : "Favorite trade"}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-white/5 hover:text-foreground"
            onClick={(event) => {
              event.stopPropagation();
              onToggleFavorite?.(trade.id);
            }}
          >
            <Star className={cn("size-4", trade.favorite && "fill-amber-400 text-amber-400")} />
          </button>
          <button
            type="button"
            aria-label={trade.pinned ? "Unpin trade" : "Pin trade"}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-white/5 hover:text-foreground"
            onClick={(event) => {
              event.stopPropagation();
              onTogglePinned?.(trade.id);
            }}
          >
            <Pin className={cn("size-4", trade.pinned && "text-sky-400")} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-sm">
        <div>
          <p className="text-xs text-muted-foreground">Entry</p>
          <p className="tabular-nums">{formatPrice(trade.entryPrice)}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Exit</p>
          <p className="tabular-nums">{formatPrice(trade.exitPrice)}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">RR</p>
          <p className="tabular-nums">{formatRr(trade.rewardRiskRatio)}</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/6 pt-3">
        <p className="text-xs text-muted-foreground">{trade.emotionBefore} → {trade.emotionAfter}</p>
        <p
          className={cn(
            "text-sm font-semibold tabular-nums",
            trade.netPnL >= 0 ? "text-[var(--badge-profit)]" : "text-[var(--badge-loss)]",
          )}
        >
          {formatUsd(trade.netPnL, { signed: true })}
        </p>
      </div>
    </GlassCard>
  );
}
