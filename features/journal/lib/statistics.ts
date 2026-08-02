import { isWinningTrade } from "@/features/journal/lib/trade-math";
import type {
  Trade,
  TradeEmotion,
  TradeMistake,
  TradeSetup,
  TradeTimeframe,
} from "@/features/journal/types/trade";

export interface HeroStatistics {
  totalTrades: number;
  winRate: number;
  averageRr: number;
  netPnL: number;
  profitFactor: number;
  expectancy: number;
  averageWin: number;
  averageLoss: number;
  currentStreak: number;
  largestWin: number;
  largestLoss: number;
  wins: number;
  losses: number;
}

export interface BucketStat {
  key: string;
  label: string;
  trades: number;
  wins: number;
  winRate: number;
  netPnL: number;
  averageRr: number;
}

export interface MistakeStat {
  mistake: TradeMistake;
  occurrences: number;
  cost: number;
  averageLoss: number;
}

export interface EmotionStat {
  emotion: TradeEmotion;
  count: number;
  winRate: number;
  netPnL: number;
}

export interface SetupStat extends BucketStat {
  setup: TradeSetup;
  bestMonth: string | null;
}

export interface CalendarDay {
  date: string;
  netPnL: number;
  tradeCount: number;
  trades: Trade[];
}

export interface EquityPoint {
  date: string;
  equity: number;
  tradeId: string;
  netPnL: number;
}

export interface AnalyticsInsights {
  mostProfitableSetup: string | null;
  leastProfitableSetup: string | null;
  mostProfitableCoin: string | null;
  worstCoin: string | null;
  averageWinningStreak: number;
  averageLosingStreak: number;
  bestWeekday: string | null;
  worstWeekday: string | null;
  bestTimeframe: string | null;
  worstTimeframe: string | null;
  mostCommonMistake: string | null;
  mostCommonEmotion: string | null;
  averageConfidence: number;
  psychologyScore: number;
  consistencyScore: number;
  riskDisciplineScore: number;
}

export interface MonthlyReview {
  monthKey: string;
  label: string;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  bestTrade: Trade | null;
  worstTrade: Trade | null;
  mostCommonMistake: string | null;
  netPnL: number;
  winRate: number;
  tradeCount: number;
}

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function average(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function sortByDate(trades: Trade[]): Trade[] {
  return [...trades].sort((a, b) => a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt));
}

export function computeHeroStatistics(trades: Trade[]): HeroStatistics {
  if (trades.length === 0) {
    return {
      totalTrades: 0,
      winRate: 0,
      averageRr: 0,
      netPnL: 0,
      profitFactor: 0,
      expectancy: 0,
      averageWin: 0,
      averageLoss: 0,
      currentStreak: 0,
      largestWin: 0,
      largestLoss: 0,
      wins: 0,
      losses: 0,
    };
  }

  const wins = trades.filter((trade) => isWinningTrade(trade.netPnL));
  const losses = trades.filter((trade) => !isWinningTrade(trade.netPnL));
  const winPnls = wins.map((trade) => trade.netPnL);
  const lossPnls = losses.map((trade) => trade.netPnL);
  const grossWins = winPnls.reduce((sum, value) => sum + value, 0);
  const grossLosses = Math.abs(lossPnls.reduce((sum, value) => sum + value, 0));
  const netPnL = trades.reduce((sum, trade) => sum + trade.netPnL, 0);
  const averageWin = average(winPnls);
  const averageLoss = average(lossPnls.map(Math.abs));
  const winRate = (wins.length / trades.length) * 100;

  const sorted = sortByDate(trades);
  let currentStreak = 0;
  if (sorted.length > 0) {
    const last = sorted[sorted.length - 1]!;
    const winning = isWinningTrade(last.netPnL);
    for (let i = sorted.length - 1; i >= 0; i -= 1) {
      const trade = sorted[i]!;
      if (isWinningTrade(trade.netPnL) === winning) {
        currentStreak += winning ? 1 : -1;
      } else {
        break;
      }
    }
  }

  return {
    totalTrades: trades.length,
    winRate: Number(winRate.toFixed(1)),
    averageRr: Number(average(trades.map((trade) => trade.rewardRiskRatio)).toFixed(2)),
    netPnL: Number(netPnL.toFixed(2)),
    profitFactor: grossLosses === 0 ? (grossWins > 0 ? Infinity : 0) : Number((grossWins / grossLosses).toFixed(2)),
    expectancy: Number((netPnL / trades.length).toFixed(2)),
    averageWin: Number(averageWin.toFixed(2)),
    averageLoss: Number(averageLoss.toFixed(2)),
    currentStreak,
    largestWin: winPnls.length ? Math.max(...winPnls) : 0,
    largestLoss: lossPnls.length ? Math.min(...lossPnls) : 0,
    wins: wins.length,
    losses: losses.length,
  };
}

function bucketBy(trades: Trade[], keyFn: (trade: Trade) => string): BucketStat[] {
  const map = new Map<string, Trade[]>();
  for (const trade of trades) {
    const key = keyFn(trade);
    const bucket = map.get(key) ?? [];
    bucket.push(trade);
    map.set(key, bucket);
  }

  return [...map.entries()]
    .map(([key, bucket]) => {
      const wins = bucket.filter((trade) => isWinningTrade(trade.netPnL)).length;
      return {
        key,
        label: key,
        trades: bucket.length,
        wins,
        winRate: Number(((wins / bucket.length) * 100).toFixed(1)),
        netPnL: Number(bucket.reduce((sum, trade) => sum + trade.netPnL, 0).toFixed(2)),
        averageRr: Number(average(bucket.map((trade) => trade.rewardRiskRatio)).toFixed(2)),
      };
    })
    .sort((a, b) => b.netPnL - a.netPnL);
}

export function pnlByPeriod(trades: Trade[], period: "day" | "week" | "month"): BucketStat[] {
  return bucketBy(trades, (trade) => {
    const date = new Date(`${trade.date}T12:00:00`);
    if (period === "day") return trade.date;
    if (period === "month") {
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    }
    const day = date.getDay();
    const mondayOffset = day === 0 ? -6 : 1 - day;
    const monday = new Date(date);
    monday.setDate(date.getDate() + mondayOffset);
    return monday.toISOString().slice(0, 10);
  });
}

export function winRateByCoin(trades: Trade[]): BucketStat[] {
  return bucketBy(trades, (trade) => trade.coin);
}

export function pnlByCoin(trades: Trade[]): BucketStat[] {
  return winRateByCoin(trades);
}

export function winRateBySetup(trades: Trade[]): BucketStat[] {
  return bucketBy(trades, (trade) => trade.setup);
}

export function rrDistribution(trades: Trade[]): BucketStat[] {
  return bucketBy(trades, (trade) => {
    const rr = trade.rewardRiskRatio;
    if (rr < 1) return "< 1R";
    if (rr < 2) return "1–2R";
    if (rr < 3) return "2–3R";
    return "3R+";
  }).sort((a, b) => a.key.localeCompare(b.key));
}

export function durationBuckets(trades: Trade[]): BucketStat[] {
  return bucketBy(trades, (trade) => {
    if (trade.durationMinutes < 15) return "< 15m";
    if (trade.durationMinutes < 60) return "15–60m";
    if (trade.durationMinutes < 240) return "1–4h";
    return "4h+";
  });
}

export function buildEquityCurve(trades: Trade[], startingEquity = 10_000): EquityPoint[] {
  let equity = startingEquity;
  return sortByDate(trades).map((trade) => {
    equity = Number((equity + trade.netPnL).toFixed(2));
    return {
      date: trade.date,
      equity,
      tradeId: trade.id,
      netPnL: trade.netPnL,
    };
  });
}

export function buildCalendarDays(trades: Trade[]): CalendarDay[] {
  const map = new Map<string, Trade[]>();
  for (const trade of trades) {
    const bucket = map.get(trade.date) ?? [];
    bucket.push(trade);
    map.set(trade.date, bucket);
  }

  return [...map.entries()]
    .map(([date, dayTrades]) => ({
      date,
      netPnL: Number(dayTrades.reduce((sum, trade) => sum + trade.netPnL, 0).toFixed(2)),
      tradeCount: dayTrades.length,
      trades: dayTrades,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function mistakeAnalysis(trades: Trade[]): MistakeStat[] {
  const mistakes = new Map<TradeMistake, number[]>();
  for (const trade of trades) {
    for (const mistake of trade.mistakes) {
      const values = mistakes.get(mistake) ?? [];
      values.push(trade.netPnL);
      mistakes.set(mistake, values);
    }
  }

  return [...mistakes.entries()]
    .map(([mistake, pnls]) => {
      const losses = pnls.filter((value) => value < 0);
      const cost = Number(pnls.reduce((sum, value) => sum + Math.min(value, 0), 0).toFixed(2));
      return {
        mistake,
        occurrences: pnls.length,
        cost,
        averageLoss: losses.length ? Number(average(losses).toFixed(2)) : 0,
      };
    })
    .sort((a, b) => a.cost - b.cost);
}

export function emotionAnalysis(trades: Trade[], phase: "before" | "after" = "before"): EmotionStat[] {
  const map = new Map<TradeEmotion, Trade[]>();
  for (const trade of trades) {
    const emotion = phase === "before" ? trade.emotionBefore : trade.emotionAfter;
    const bucket = map.get(emotion) ?? [];
    bucket.push(trade);
    map.set(emotion, bucket);
  }

  return [...map.entries()]
    .map(([emotion, bucket]) => {
      const wins = bucket.filter((trade) => isWinningTrade(trade.netPnL)).length;
      return {
        emotion,
        count: bucket.length,
        winRate: Number(((wins / bucket.length) * 100).toFixed(1)),
        netPnL: Number(bucket.reduce((sum, trade) => sum + trade.netPnL, 0).toFixed(2)),
      };
    })
    .sort((a, b) => b.count - a.count);
}

export function setupAnalysis(trades: Trade[]): SetupStat[] {
  const bySetup = new Map<TradeSetup, Trade[]>();
  for (const trade of trades) {
    const bucket = bySetup.get(trade.setup) ?? [];
    bucket.push(trade);
    bySetup.set(trade.setup, bucket);
  }

  return [...bySetup.entries()]
    .map(([setup, bucket]) => {
      const wins = bucket.filter((trade) => isWinningTrade(trade.netPnL)).length;
      const monthly = pnlByPeriod(bucket, "month");
      const bestMonth = monthly[0]?.key ?? null;
      return {
        key: setup,
        label: setup,
        setup,
        trades: bucket.length,
        wins,
        winRate: Number(((wins / bucket.length) * 100).toFixed(1)),
        netPnL: Number(bucket.reduce((sum, trade) => sum + trade.netPnL, 0).toFixed(2)),
        averageRr: Number(average(bucket.map((trade) => trade.rewardRiskRatio)).toFixed(2)),
        bestMonth,
      };
    })
    .sort((a, b) => b.netPnL - a.netPnL);
}

function streakAverages(trades: Trade[]): { avgWin: number; avgLoss: number } {
  const sorted = sortByDate(trades);
  const winStreaks: number[] = [];
  const lossStreaks: number[] = [];
  let current = 0;
  let mode: "win" | "loss" | null = null;

  for (const trade of sorted) {
    const win = isWinningTrade(trade.netPnL);
    const nextMode = win ? "win" : "loss";
    if (mode === nextMode) {
      current += 1;
    } else {
      if (mode === "win" && current > 0) winStreaks.push(current);
      if (mode === "loss" && current > 0) lossStreaks.push(current);
      mode = nextMode;
      current = 1;
    }
  }
  if (mode === "win" && current > 0) winStreaks.push(current);
  if (mode === "loss" && current > 0) lossStreaks.push(current);

  return {
    avgWin: Number(average(winStreaks).toFixed(1)),
    avgLoss: Number(average(lossStreaks).toFixed(1)),
  };
}

function bestWorstBy(trades: Trade[], keyFn: (trade: Trade) => string): { best: string | null; worst: string | null } {
  const buckets = bucketBy(trades, keyFn);
  if (buckets.length === 0) return { best: null, worst: null };
  return {
    best: buckets[0]?.label ?? null,
    worst: buckets[buckets.length - 1]?.label ?? null,
  };
}

export function computeAnalyticsInsights(trades: Trade[]): AnalyticsInsights {
  if (trades.length === 0) {
    return {
      mostProfitableSetup: null,
      leastProfitableSetup: null,
      mostProfitableCoin: null,
      worstCoin: null,
      averageWinningStreak: 0,
      averageLosingStreak: 0,
      bestWeekday: null,
      worstWeekday: null,
      bestTimeframe: null,
      worstTimeframe: null,
      mostCommonMistake: null,
      mostCommonEmotion: null,
      averageConfidence: 0,
      psychologyScore: 0,
      consistencyScore: 0,
      riskDisciplineScore: 0,
    };
  }

  const setups = setupAnalysis(trades);
  const coins = pnlByCoin(trades);
  const streaks = streakAverages(trades);
  const weekdays = bestWorstBy(trades, (trade) => WEEKDAYS[new Date(`${trade.date}T12:00:00`).getDay()] ?? "Unknown");
  const timeframes = bestWorstBy(trades, (trade) => trade.timeframe);
  const mistakes = mistakeAnalysis(trades);
  const emotions = emotionAnalysis(trades);
  const hero = computeHeroStatistics(trades);

  const disciplineTrades = trades.filter(
    (trade) => !trade.mistakes.includes("No Stop") && !trade.mistakes.includes("Oversized Position"),
  ).length;
  const calmEmotions = trades.filter((trade) =>
    ["Patience", "Confidence"].includes(trade.emotionBefore),
  ).length;

  return {
    mostProfitableSetup: setups[0]?.setup ?? null,
    leastProfitableSetup: setups[setups.length - 1]?.setup ?? null,
    mostProfitableCoin: coins[0]?.label ?? null,
    worstCoin: coins[coins.length - 1]?.label ?? null,
    averageWinningStreak: streaks.avgWin,
    averageLosingStreak: streaks.avgLoss,
    bestWeekday: weekdays.best,
    worstWeekday: weekdays.worst,
    bestTimeframe: timeframes.best as TradeTimeframe | null,
    worstTimeframe: timeframes.worst as TradeTimeframe | null,
    mostCommonMistake: mistakes[0]?.mistake ?? null,
    mostCommonEmotion: emotions[0]?.emotion ?? null,
    averageConfidence: Number(average(trades.map((trade) => trade.confidence)).toFixed(1)),
    psychologyScore: Number(((calmEmotions / trades.length) * 100).toFixed(0)),
    consistencyScore: Number(Math.min(100, hero.winRate + hero.averageRr * 10).toFixed(0)),
    riskDisciplineScore: Number(((disciplineTrades / trades.length) * 100).toFixed(0)),
  };
}

export function buildMonthlyReview(trades: Trade[], monthKey?: string): MonthlyReview | null {
  const months = pnlByPeriod(trades, "month");
  if (months.length === 0) return null;
  const target = monthKey ?? months[0]?.key;
  if (!target) return null;

  const monthTrades = trades.filter((trade) => trade.date.startsWith(target));
  const hero = computeHeroStatistics(monthTrades);
  const mistakes = mistakeAnalysis(monthTrades);
  const setups = setupAnalysis(monthTrades);
  const sorted = [...monthTrades].sort((a, b) => b.netPnL - a.netPnL);
  const bestTrade = sorted[0] ?? null;
  const worstTrade = sorted[sorted.length - 1] ?? null;

  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const suggestions: string[] = [];

  if (hero.winRate >= 50) strengths.push(`Win rate held at ${hero.winRate}% — edge is present.`);
  if (hero.averageRr >= 1.5) strengths.push(`Average RR of ${hero.averageRr} shows healthy payoff.`);
  if (setups[0] && setups[0].netPnL > 0) {
    strengths.push(`${setups[0].setup} was your edge this month (+$${setups[0].netPnL}).`);
  }

  if (hero.winRate < 45) weaknesses.push(`Win rate slipped to ${hero.winRate}%. Review entries.`);
  if (mistakes[0]) {
    weaknesses.push(`${mistakes[0].mistake} cost $${Math.abs(mistakes[0].cost)} across ${mistakes[0].occurrences} trades.`);
    suggestions.push(`Write a pre-trade checklist that blocks “${mistakes[0].mistake}”.`);
  }
  if (hero.averageLoss > hero.averageWin && hero.averageWin > 0) {
    weaknesses.push("Average loss exceeds average win — tighten exits or widen winners.");
    suggestions.push("Hold A+ setups to planned TP; cut C setups at first invalidation.");
  }
  if (suggestions.length === 0) {
    suggestions.push("Keep risk ≤1% and only take A/B grade setups for the next 10 trades.");
  }

  const [year, month] = target.split("-");
  const label = new Date(Number(year), Number(month) - 1, 1).toLocaleString(undefined, {
    month: "long",
    year: "numeric",
  });

  return {
    monthKey: target,
    label,
    summary:
      hero.netPnL >= 0
        ? `You finished ${label} profitable at $${hero.netPnL.toFixed(2)} across ${hero.totalTrades} trades.`
        : `You finished ${label} down $${Math.abs(hero.netPnL).toFixed(2)}. Process repairs will matter more than volume.`,
    strengths,
    weaknesses,
    suggestions,
    bestTrade,
    worstTrade,
    mostCommonMistake: mistakes[0]?.mistake ?? null,
    netPnL: hero.netPnL,
    winRate: hero.winRate,
    tradeCount: hero.totalTrades,
  };
}

export function bestAndWorstTimeOfDay(trades: Trade[]): { best: string | null; worst: string | null } {
  // Seeded journals use date-only stamps; bucket by created hour when available.
  const buckets = bucketBy(trades, (trade) => {
    const hour = new Date(trade.createdAt).getUTCHours();
    const start = String(hour).padStart(2, "0");
    const end = String((hour + 1) % 24).padStart(2, "0");
    return `${start}:00–${end}:00 UTC`;
  });
  if (buckets.length === 0) return { best: null, worst: null };
  return { best: buckets[0]?.label ?? null, worst: buckets[buckets.length - 1]?.label ?? null };
}

export function mostTradedCoin(trades: Trade[]): string | null {
  const coins = winRateByCoin(trades).sort((a, b) => b.trades - a.trades);
  return coins[0]?.label ?? null;
}
