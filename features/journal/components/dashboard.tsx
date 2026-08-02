"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BookOpen, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AchievementBadges } from "@/features/journal/components/achievement-badges";
import { JournalCalendar } from "@/features/journal/components/calendar";
import { CompareTrades } from "@/features/journal/components/compare-trades";
import { DailyChecklist } from "@/features/journal/components/daily-checklist";
import { EmotionChart } from "@/features/journal/components/emotion-chart";
import { Filters } from "@/features/journal/components/filters";
import { JournalHeader } from "@/features/journal/components/header";
import { InsightCards } from "@/features/journal/components/insight-cards";
import { MistakeAnalysis } from "@/features/journal/components/mistake-analysis";
import { MonthlySummary } from "@/features/journal/components/monthly-summary";
import { PnlChart } from "@/features/journal/components/pnl-chart";
import { RrChart } from "@/features/journal/components/rr-chart";
import { ScreenshotGallery } from "@/features/journal/components/screenshot-gallery";
import { SetupAnalysis } from "@/features/journal/components/setup-analysis";
import { JournalSidebar } from "@/features/journal/components/sidebar";
import { Statistics } from "@/features/journal/components/statistics";
import { TradeCard } from "@/features/journal/components/trade-card";
import { TradeDetails } from "@/features/journal/components/trade-details";
import { TradeForm } from "@/features/journal/components/trade-form";
import { TradeTable } from "@/features/journal/components/trade-table";
import { WeeklyReviewPopup } from "@/features/journal/components/weekly-review-popup";
import { GlassCard } from "@/features/journal/components/glass-card";
import { useTradeJournal } from "@/features/journal/hooks/use-trade-journal";
import { csvToTradeDrafts, tradesToCsv } from "@/features/journal/lib/csv";
import { useTradeJournalStore } from "@/features/journal/stores/trade-journal-store";
import type { TradeDraft, TradeGrade } from "@/features/journal/types/trade";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { EmptyState } from "@/shared/components/empty-state";

const EquityCurve = dynamic(
  () =>
    import("@/features/journal/components/equity-curve").then((mod) => ({
      default: mod.EquityCurve,
    })),
  {
    ssr: false,
    loading: () => (
      <GlassCard hover={false} className="flex h-72 items-center justify-center text-sm text-muted-foreground">
        Loading equity curve…
      </GlassCard>
    ),
  },
);

export function JournalDashboard() {
  const reduced = useReducedMotion();
  const journal = useTradeJournal();

  const setActiveView = useTradeJournalStore((state) => state.setActiveView);
  const setFilters = useTradeJournalStore((state) => state.setFilters);
  const resetFilters = useTradeJournalStore((state) => state.resetFilters);
  const selectTrade = useTradeJournalStore((state) => state.selectTrade);
  const setSelectedTradeIds = useTradeJournalStore((state) => state.setSelectedTradeIds);
  const openCreateForm = useTradeJournalStore((state) => state.openCreateForm);
  const openEditForm = useTradeJournalStore((state) => state.openEditForm);
  const closeForm = useTradeJournalStore((state) => state.closeForm);
  const addTrade = useTradeJournalStore((state) => state.addTrade);
  const addTrades = useTradeJournalStore((state) => state.addTrades);
  const updateTrade = useTradeJournalStore((state) => state.updateTrade);
  const deleteTrades = useTradeJournalStore((state) => state.deleteTrades);
  const bulkUpdateTrades = useTradeJournalStore((state) => state.bulkUpdateTrades);
  const toggleFavorite = useTradeJournalStore((state) => state.toggleFavorite);
  const togglePinned = useTradeJournalStore((state) => state.togglePinned);
  const setCompareTrade = useTradeJournalStore((state) => state.setCompareTrade);
  const setChecklistOpen = useTradeJournalStore((state) => state.setChecklistOpen);

  const handleExport = useCallback(() => {
    const csv = tradesToCsv(journal.filteredTrades);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `trade-journal-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  }, [journal.filteredTrades]);

  const handleImport = useCallback(
    async (file: File) => {
      const text = await file.text();
      const drafts = csvToTradeDrafts(text);
      if (drafts.length > 0) addTrades(drafts);
    },
    [addTrades],
  );

  const handleSubmit = useCallback(
    (draft: TradeDraft) => {
      if (journal.editingTrade) {
        updateTrade(journal.editingTrade.id, draft);
        return;
      }
      addTrade(draft);
    },
    [addTrade, journal.editingTrade, updateTrade],
  );

  const handleBulkGrade = useCallback(
    (grade: TradeGrade) => {
      bulkUpdateTrades(journal.selectedTradeIds, { grade });
    },
    [bulkUpdateTrades, journal.selectedTradeIds],
  );

  const pinnedAndRecent = useMemo(() => {
    const pinned = journal.pinnedTrades.slice(0, 4);
    const recent = journal.filteredTrades
      .filter((trade) => !trade.pinned)
      .slice(0, Math.max(0, 4 - pinned.length));
    return [...pinned, ...recent];
  }, [journal.filteredTrades, journal.pinnedTrades]);

  if (!journal.hasHydrated) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-sm text-muted-foreground">
        Loading journal…
      </div>
    );
  }

  return (
    <div className="relative space-y-6 pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-72 bg-[radial-gradient(ellipse_at_top,oklch(0.45_0.08_250_/0.22),transparent_65%)]"
      />

      <JournalHeader
        search={journal.filters.search}
        onSearchChange={(value) => setFilters({ search: value })}
        onExport={handleExport}
        onImport={handleImport}
      />

      <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <JournalSidebar activeView={journal.activeView} onChange={setActiveView} />
        </aside>

        <div className="min-w-0 space-y-6">
          <Filters
            filters={journal.filters}
            coins={journal.allCoins}
            onChange={setFilters}
            onReset={resetFilters}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={journal.activeView}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {journal.activeView === "overview" ? (
                <>
                  <Statistics hero={journal.hero} />
                  {journal.filteredTrades.length === 0 ? (
                    <EmptyState
                      icon={<BookOpen className="size-8" />}
                      title="Your edge starts with the first logged trade"
                      description="Capture entry, risk, emotion, and mistakes. The journal turns noise into answers."
                      action={
                        <Button type="button" onClick={openCreateForm} className="gap-1.5">
                          <Plus className="size-4" />
                          Log your first trade
                        </Button>
                      }
                    />
                  ) : (
                    <>
                      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
                        <EquityCurve points={journal.equityCurve} />
                        <JournalCalendar
                          days={journal.calendarDays}
                          onSelectTrade={selectTrade}
                        />
                      </div>
                      <div className="grid gap-4 lg:grid-cols-2">
                        <PnlChart title="Monthly PnL" data={journal.monthlyPnL} />
                        <PnlChart title="Weekly PnL" data={journal.weeklyPnL} />
                      </div>
                      <InsightCards insights={journal.insights} />
                      <AchievementBadges
                        trades={journal.filteredTrades}
                        hero={journal.hero}
                        insights={journal.insights}
                      />
                      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                        {pinnedAndRecent.map((trade) => (
                          <TradeCard
                            key={trade.id}
                            trade={trade}
                            onSelect={selectTrade}
                            onToggleFavorite={toggleFavorite}
                            onTogglePinned={togglePinned}
                          />
                        ))}
                      </div>
                      <CompareTrades
                        trades={journal.filteredTrades}
                        selected={journal.compareTrades}
                        onSelect={setCompareTrade}
                      />
                    </>
                  )}
                </>
              ) : null}

              {journal.activeView === "trades" ? (
                <TradeTable
                  trades={journal.filteredTrades}
                  selectedIds={journal.selectedTradeIds}
                  onSelectIds={setSelectedTradeIds}
                  onOpenTrade={selectTrade}
                  onDeleteSelected={() => deleteTrades(journal.selectedTradeIds)}
                  onBulkGrade={handleBulkGrade}
                />
              ) : null}

              {journal.activeView === "analytics" ? (
                <>
                  <Statistics hero={journal.hero} />
                  <InsightCards insights={journal.insights} />
                  <div className="grid gap-4 lg:grid-cols-2">
                    <EquityCurve points={journal.equityCurve} />
                    <PnlChart title="Daily PnL" data={journal.dailyPnL} />
                    <PnlChart title="PnL by coin" data={journal.coinPnL} />
                    <PnlChart title="Win rate by coin" data={journal.coinWinRates} />
                    <PnlChart title="Win rate by setup" data={journal.setupWinRates} />
                    <RrChart data={journal.rrBuckets} />
                    <PnlChart title="Trade duration" data={journal.durationStats} />
                    <GlassCard hover={false} className="space-y-3">
                      <h3 className="text-sm font-medium">Session timing</h3>
                      <dl className="space-y-2 text-sm">
                        <div className="flex justify-between gap-2">
                          <dt className="text-muted-foreground">Most traded coin</dt>
                          <dd>{journal.topCoin ?? "—"}</dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-muted-foreground">Best time of day</dt>
                          <dd>{journal.timeOfDay.best ?? "—"}</dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-muted-foreground">Worst time of day</dt>
                          <dd>{journal.timeOfDay.worst ?? "—"}</dd>
                        </div>
                      </dl>
                    </GlassCard>
                  </div>
                </>
              ) : null}

              {journal.activeView === "calendar" ? (
                <JournalCalendar days={journal.calendarDays} onSelectTrade={selectTrade} />
              ) : null}

              {journal.activeView === "setups" ? <SetupAnalysis setups={journal.setups} /> : null}

              {journal.activeView === "mistakes" ? (
                <MistakeAnalysis mistakes={journal.mistakes} />
              ) : null}

              {journal.activeView === "emotions" ? (
                <div className="space-y-4">
                  <EmotionChart data={journal.emotions} />
                  <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {journal.emotions.map((emotion) => (
                      <GlassCard key={emotion.emotion} className="space-y-1 p-4">
                        <p className="text-sm font-medium">{emotion.emotion}</p>
                        <p className="text-xs text-muted-foreground">
                          {emotion.count} trades · {emotion.winRate}% win rate
                        </p>
                      </GlassCard>
                    ))}
                  </div>
                </div>
              ) : null}

              {journal.activeView === "gallery" ? (
                <ScreenshotGallery
                  trades={journal.filteredTrades}
                  onSelectTrade={selectTrade}
                />
              ) : null}

              {journal.activeView === "review" ? (
                <MonthlySummary
                  review={journal.monthlyReview}
                  onSelectTrade={selectTrade}
                />
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <TradeDetails
        trade={journal.selectedTrade}
        onClose={() => selectTrade(null)}
        onEdit={openEditForm}
        onToggleFavorite={toggleFavorite}
        onTogglePinned={togglePinned}
      />

      <TradeForm
        open={journal.formOpen}
        trade={journal.editingTrade}
        onClose={closeForm}
        onSubmit={handleSubmit}
      />

      <DailyChecklist open={journal.checklistOpen} onOpenChange={setChecklistOpen} />
      <WeeklyReviewPopup hero={journal.hero} insights={journal.insights} />
    </div>
  );
}
