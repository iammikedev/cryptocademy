export const TRADE_DIRECTIONS = ["Long", "Short"] as const;
export type TradeDirection = (typeof TRADE_DIRECTIONS)[number];

export const TRADE_SETUPS = [
  "Trend Pullback",
  "Breakout",
  "Liquidity Sweep",
  "Reversal",
  "Scalp",
  "Swing",
] as const;
export type TradeSetup = (typeof TRADE_SETUPS)[number];

export const TRADE_GRADES = ["A", "B", "C", "D", "F"] as const;
export type TradeGrade = (typeof TRADE_GRADES)[number];

export const TRADE_EMOTIONS = [
  "Fear",
  "Greed",
  "Confidence",
  "Stress",
  "Patience",
  "Hope",
  "Frustration",
] as const;
export type TradeEmotion = (typeof TRADE_EMOTIONS)[number];

export const TRADE_MISTAKES = [
  "Overtrading",
  "FOMO",
  "Revenge Trading",
  "Moving Stop",
  "No Stop",
  "Early Exit",
  "Late Entry",
  "Oversized Position",
  "Counter Trend",
] as const;
export type TradeMistake = (typeof TRADE_MISTAKES)[number];

export const TRADE_TIMEFRAMES = ["1m", "5m", "15m", "1h", "4h", "1D"] as const;
export type TradeTimeframe = (typeof TRADE_TIMEFRAMES)[number];

export interface TradeScreenshot {
  id: string;
  url: string;
  caption?: string;
  kind: "before" | "after" | "annotation";
}

export interface Trade {
  id: string;
  coin: string;
  direction: TradeDirection;
  date: string;
  timeframe: TradeTimeframe;
  entryPrice: number;
  exitPrice: number;
  stopLoss: number;
  takeProfit: number;
  positionSize: number;
  riskPercent: number;
  rewardRiskRatio: number;
  grossPnL: number;
  netPnL: number;
  fees: number;
  fundingFees: number;
  emotionBefore: TradeEmotion;
  emotionAfter: TradeEmotion;
  confidence: number;
  setup: TradeSetup;
  tags: string[];
  mistakes: TradeMistake[];
  notes: string;
  lessons: string;
  grade: TradeGrade;
  screenshots: TradeScreenshot[];
  favorite: boolean;
  pinned: boolean;
  durationMinutes: number;
  createdAt: string;
  updatedAt: string;
}

export type TradeDraft = Omit<Trade, "id" | "createdAt" | "updatedAt"> &
  Partial<Pick<Trade, "id" | "createdAt" | "updatedAt">>;

export type JournalView =
  | "overview"
  | "trades"
  | "analytics"
  | "calendar"
  | "setups"
  | "mistakes"
  | "emotions"
  | "gallery"
  | "review";

export interface TradeFilters {
  search: string;
  dateFrom: string | null;
  dateTo: string | null;
  coins: string[];
  setups: TradeSetup[];
  directions: TradeDirection[];
  grades: TradeGrade[];
  emotions: TradeEmotion[];
  outcome: "all" | "win" | "loss";
  minRr: number | null;
  maxRr: number | null;
  tags: string[];
  favoritesOnly: boolean;
}

export const DEFAULT_TRADE_FILTERS: TradeFilters = {
  search: "",
  dateFrom: null,
  dateTo: null,
  coins: [],
  setups: [],
  directions: [],
  grades: [],
  emotions: [],
  outcome: "all",
  minRr: null,
  maxRr: null,
  tags: [],
  favoritesOnly: false,
};
