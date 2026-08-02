"use client";

import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/features/journal/components/glass-card";
import { formatPercent, formatUsd } from "@/features/journal/lib/format";
import type { MonthlyReview } from "@/features/journal/lib/statistics";

interface MonthlySummaryProps {
  review: MonthlyReview | null;
  onSelectTrade?: (id: string) => void;
}

export function MonthlySummary({ review, onSelectTrade }: MonthlySummaryProps) {
  if (!review) {
    return (
      <GlassCard hover={false} className="flex min-h-64 items-center justify-center text-sm text-muted-foreground">
        Monthly review unlocks after your first journaled trades.
      </GlassCard>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <GlassCard hover={false} className="space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Auto review</p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">{review.label}</h3>
          </div>
          <div className="text-right">
            <p
              className={
                review.netPnL >= 0 ? "text-xl font-semibold text-[var(--badge-profit)]" : "text-xl font-semibold text-[var(--badge-loss)]"
              }
            >
              {formatUsd(review.netPnL, { signed: true })}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatPercent(review.winRate)} win rate · {review.tradeCount} trades
            </p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{review.summary}</p>

        <div className="grid gap-4 md:grid-cols-3">
          <section className="space-y-2">
            <h4 className="text-xs font-medium tracking-wide text-emerald-400 uppercase">Strengths</h4>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              {review.strengths.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </section>
          <section className="space-y-2">
            <h4 className="text-xs font-medium tracking-wide text-rose-400 uppercase">Weaknesses</h4>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              {review.weaknesses.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </section>
          <section className="space-y-2">
            <h4 className="text-xs font-medium tracking-wide text-sky-400 uppercase">Suggestions</h4>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              {review.suggestions.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </section>
        </div>
      </GlassCard>

      <div className="space-y-3">
        <GlassCard
          className="space-y-2"
          onClick={() => review.bestTrade && onSelectTrade?.(review.bestTrade.id)}
        >
          <p className="text-xs text-muted-foreground">Best trade</p>
          {review.bestTrade ? (
            <>
              <p className="font-medium">
                {review.bestTrade.coin} {review.bestTrade.direction}
              </p>
              <p className="text-sm text-[var(--badge-profit)]">
                {formatUsd(review.bestTrade.netPnL, { signed: true })}
              </p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">—</p>
          )}
        </GlassCard>
        <GlassCard
          className="space-y-2"
          onClick={() => review.worstTrade && onSelectTrade?.(review.worstTrade.id)}
        >
          <p className="text-xs text-muted-foreground">Worst trade</p>
          {review.worstTrade ? (
            <>
              <p className="font-medium">
                {review.worstTrade.coin} {review.worstTrade.direction}
              </p>
              <p className="text-sm text-[var(--badge-loss)]">
                {formatUsd(review.worstTrade.netPnL, { signed: true })}
              </p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">—</p>
          )}
        </GlassCard>
        <GlassCard hover={false} className="space-y-2">
          <p className="text-xs text-muted-foreground">Most common mistake</p>
          {review.mostCommonMistake ? (
            <Badge variant="destructive">{review.mostCommonMistake}</Badge>
          ) : (
            <p className="text-sm text-muted-foreground">Clean month — no tagged mistakes</p>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
