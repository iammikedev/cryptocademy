"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatPercent, formatUsd } from "@/features/journal/lib/format";
import type { AnalyticsInsights, HeroStatistics } from "@/features/journal/lib/statistics";
import { useTradeJournalStore } from "@/features/journal/stores/trade-journal-store";

interface WeeklyReviewPopupProps {
  hero: HeroStatistics;
  insights: AnalyticsInsights;
}

function currentWeekKey(): string {
  const now = new Date();
  const day = now.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + mondayOffset);
  return monday.toISOString().slice(0, 10);
}

export function WeeklyReviewPopup({ hero, insights }: WeeklyReviewPopupProps) {
  const seenKey = useTradeJournalStore((state) => state.weeklyReviewSeenKey);
  const markSeen = useTradeJournalStore((state) => state.markWeeklyReviewSeen);
  const weekKey = currentWeekKey();
  const open = Boolean(hero.totalTrades > 0 && seenKey !== weekKey && nowIsWeekend());

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) markSeen(weekKey);
      }}
    >
      <DialogContent className="max-w-lg border-white/10">
        <DialogHeader>
          <DialogTitle>Weekly review</DialogTitle>
        </DialogHeader>
        <div className="space-y-3 text-sm">
          <p className="text-muted-foreground">
            Quick pulse on this week&apos;s simulated edge — close the loop before Monday.
          </p>
          <ul className="space-y-2 rounded-xl border border-white/8 bg-white/[0.03] p-4">
            <li>Net PnL: {formatUsd(hero.netPnL, { signed: true })}</li>
            <li>Win rate: {formatPercent(hero.winRate)}</li>
            <li>Best setup: {insights.mostProfitableSetup ?? "—"}</li>
            <li>Watch out for: {insights.mostCommonMistake ?? "No dominant mistake"}</li>
            <li>
              Scores — Psych {insights.psychologyScore} · Consistency {insights.consistencyScore} ·
              Risk {insights.riskDisciplineScore}
            </li>
          </ul>
          <div className="flex justify-end">
            <Button type="button" onClick={() => markSeen(weekKey)}>
              Mark reviewed
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function nowIsWeekend(): boolean {
  const day = new Date().getDay();
  return day === 0 || day === 6;
}
