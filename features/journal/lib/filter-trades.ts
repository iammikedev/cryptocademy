import { isWinningTrade } from "@/features/journal/lib/trade-math";
import type { Trade, TradeFilters } from "@/features/journal/types/trade";

export function filterTrades(trades: Trade[], filters: TradeFilters): Trade[] {
  const query = filters.search.trim().toLowerCase();

  return trades.filter((trade) => {
    if (filters.favoritesOnly && !trade.favorite) return false;
    if (filters.dateFrom && trade.date < filters.dateFrom) return false;
    if (filters.dateTo && trade.date > filters.dateTo) return false;
    if (filters.coins.length > 0 && !filters.coins.includes(trade.coin)) return false;
    if (filters.setups.length > 0 && !filters.setups.includes(trade.setup)) return false;
    if (filters.directions.length > 0 && !filters.directions.includes(trade.direction)) return false;
    if (filters.grades.length > 0 && !filters.grades.includes(trade.grade)) return false;
    if (
      filters.emotions.length > 0 &&
      !filters.emotions.includes(trade.emotionBefore) &&
      !filters.emotions.includes(trade.emotionAfter)
    ) {
      return false;
    }
    if (filters.outcome === "win" && !isWinningTrade(trade.netPnL)) return false;
    if (filters.outcome === "loss" && isWinningTrade(trade.netPnL)) return false;
    if (filters.minRr !== null && trade.rewardRiskRatio < filters.minRr) return false;
    if (filters.maxRr !== null && trade.rewardRiskRatio > filters.maxRr) return false;
    if (filters.tags.length > 0 && !filters.tags.every((tag) => trade.tags.includes(tag))) return false;

    if (!query) return true;

    const haystack = [
      trade.coin,
      trade.setup,
      trade.notes,
      trade.lessons,
      trade.direction,
      trade.grade,
      trade.emotionBefore,
      trade.emotionAfter,
      ...trade.tags,
      ...trade.mistakes,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });
}
