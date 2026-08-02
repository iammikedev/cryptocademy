"use client";

import { useMemo } from "react";

import { filterTrades } from "@/features/journal/lib/filter-trades";
import {
  bestAndWorstTimeOfDay,
  buildCalendarDays,
  buildEquityCurve,
  buildMonthlyReview,
  computeAnalyticsInsights,
  computeHeroStatistics,
  durationBuckets,
  emotionAnalysis,
  mistakeAnalysis,
  mostTradedCoin,
  pnlByCoin,
  pnlByPeriod,
  rrDistribution,
  setupAnalysis,
  winRateByCoin,
  winRateBySetup,
} from "@/features/journal/lib/statistics";
import { useTradeJournalStore } from "@/features/journal/stores/trade-journal-store";

export function useTradeJournal() {
  const trades = useTradeJournalStore((state) => state.trades);
  const filters = useTradeJournalStore((state) => state.filters);
  const activeView = useTradeJournalStore((state) => state.activeView);
  const selectedTradeId = useTradeJournalStore((state) => state.selectedTradeId);
  const selectedTradeIds = useTradeJournalStore((state) => state.selectedTradeIds);
  const compareTradeIds = useTradeJournalStore((state) => state.compareTradeIds);
  const formOpen = useTradeJournalStore((state) => state.formOpen);
  const editingTradeId = useTradeJournalStore((state) => state.editingTradeId);
  const checklistOpen = useTradeJournalStore((state) => state.checklistOpen);
  const hasHydrated = useTradeJournalStore((state) => state.hasHydrated);

  const filteredTrades = useMemo(() => filterTrades(trades, filters), [trades, filters]);

  const pinnedTrades = useMemo(
    () => filteredTrades.filter((trade) => trade.pinned),
    [filteredTrades],
  );

  const favoriteTrades = useMemo(
    () => filteredTrades.filter((trade) => trade.favorite),
    [filteredTrades],
  );

  const selectedTrade = useMemo(
    () => trades.find((trade) => trade.id === selectedTradeId) ?? null,
    [trades, selectedTradeId],
  );

  const editingTrade = useMemo(
    () => trades.find((trade) => trade.id === editingTradeId) ?? null,
    [trades, editingTradeId],
  );

  const hero = useMemo(() => computeHeroStatistics(filteredTrades), [filteredTrades]);
  const equityCurve = useMemo(() => buildEquityCurve(filteredTrades), [filteredTrades]);
  const calendarDays = useMemo(() => buildCalendarDays(filteredTrades), [filteredTrades]);
  const insights = useMemo(() => computeAnalyticsInsights(filteredTrades), [filteredTrades]);
  const monthlyReview = useMemo(() => buildMonthlyReview(filteredTrades), [filteredTrades]);
  const setups = useMemo(() => setupAnalysis(filteredTrades), [filteredTrades]);
  const mistakes = useMemo(() => mistakeAnalysis(filteredTrades), [filteredTrades]);
  const emotions = useMemo(() => emotionAnalysis(filteredTrades), [filteredTrades]);
  const monthlyPnL = useMemo(() => pnlByPeriod(filteredTrades, "month"), [filteredTrades]);
  const weeklyPnL = useMemo(() => pnlByPeriod(filteredTrades, "week"), [filteredTrades]);
  const dailyPnL = useMemo(() => pnlByPeriod(filteredTrades, "day"), [filteredTrades]);
  const coinWinRates = useMemo(() => winRateByCoin(filteredTrades), [filteredTrades]);
  const coinPnL = useMemo(() => pnlByCoin(filteredTrades), [filteredTrades]);
  const setupWinRates = useMemo(() => winRateBySetup(filteredTrades), [filteredTrades]);
  const rrBuckets = useMemo(() => rrDistribution(filteredTrades), [filteredTrades]);
  const durationStats = useMemo(() => durationBuckets(filteredTrades), [filteredTrades]);
  const timeOfDay = useMemo(() => bestAndWorstTimeOfDay(filteredTrades), [filteredTrades]);
  const topCoin = useMemo(() => mostTradedCoin(filteredTrades), [filteredTrades]);

  const compareTrades = useMemo(() => {
    const [a, b] = compareTradeIds;
    return [
      trades.find((trade) => trade.id === a) ?? null,
      trades.find((trade) => trade.id === b) ?? null,
    ] as const;
  }, [trades, compareTradeIds]);

  const allCoins = useMemo(
    () => [...new Set(trades.map((trade) => trade.coin))].sort(),
    [trades],
  );

  const allTags = useMemo(
    () => [...new Set(trades.flatMap((trade) => trade.tags))].sort(),
    [trades],
  );

  return {
    trades,
    filteredTrades,
    pinnedTrades,
    favoriteTrades,
    filters,
    activeView,
    selectedTrade,
    selectedTradeIds,
    editingTrade,
    formOpen,
    checklistOpen,
    hasHydrated,
    hero,
    equityCurve,
    calendarDays,
    insights,
    monthlyReview,
    setups,
    mistakes,
    emotions,
    monthlyPnL,
    weeklyPnL,
    dailyPnL,
    coinWinRates,
    coinPnL,
    setupWinRates,
    rrBuckets,
    durationStats,
    timeOfDay,
    topCoin,
    compareTrades,
    allCoins,
    allTags,
  };
}
