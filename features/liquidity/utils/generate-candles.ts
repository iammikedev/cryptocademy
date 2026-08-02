import type { LiquidityCandle } from "../types";

function candle(open: number, high: number, low: number, close: number, volume = 100): LiquidityCandle {
  return {
    open,
    high: Math.max(high, open, close),
    low: Math.min(low, open, close),
    close,
    volume,
  };
}

/** Rising structure into equal highs — buy-side liquidity story. */
export function generateBuySideSeries(): LiquidityCandle[] {
  return [
    candle(100, 102, 99, 101.5, 80),
    candle(101.5, 104, 101, 103.2, 90),
    candle(103.2, 105.5, 102.8, 104.8, 95),
    candle(104.8, 107, 104.2, 106.4, 100),
    candle(106.4, 108.2, 105.8, 107.6, 110),
    candle(107.6, 109.5, 107, 108.8, 120),
    candle(108.8, 110.2, 108.2, 109.4, 130),
    candle(109.4, 110.2, 108.6, 109.8, 140), // equal high area
    candle(109.8, 110.25, 108.9, 109.5, 150),
    candle(109.5, 111.8, 109.2, 111.4, 220), // sweep
    candle(111.4, 111.6, 107.8, 108.2, 260), // reverse
    candle(108.2, 108.6, 105.5, 106.1, 200),
    candle(106.1, 106.8, 103.8, 104.4, 180),
  ];
}

/** Falling structure into equal lows — sell-side liquidity story. */
export function generateSellSideSeries(): LiquidityCandle[] {
  return [
    candle(110, 111, 108.5, 109.2, 80),
    candle(109.2, 109.8, 106.8, 107.4, 90),
    candle(107.4, 108, 105.2, 105.8, 95),
    candle(105.8, 106.4, 103.6, 104.2, 100),
    candle(104.2, 104.8, 102.2, 102.9, 110),
    candle(102.9, 103.4, 101.2, 101.8, 120),
    candle(101.8, 102.4, 100.4, 100.9, 130),
    candle(100.9, 101.5, 100.35, 100.7, 140), // equal low
    candle(100.7, 101.2, 100.3, 100.85, 150),
    candle(100.85, 101, 98.4, 98.9, 230), // sweep
    candle(98.9, 102.6, 98.6, 102.1, 270), // reverse
    candle(102.1, 104.2, 101.6, 103.6, 200),
    candle(103.6, 105.8, 103, 105.2, 180),
  ];
}

/** Equal highs practice chart. */
export function generateEqualHighsSeries(): LiquidityCandle[] {
  return [
    candle(98, 99.5, 97.2, 99, 70),
    candle(99, 101.2, 98.6, 100.8, 80),
    candle(100.8, 102.4, 100.2, 101.6, 85),
    candle(101.6, 103.8, 101, 103.2, 90),
    candle(103.2, 105, 102.6, 104.4, 100),
    candle(104.4, 105.1, 103.2, 103.8, 95),
    candle(103.8, 104.6, 102.4, 103, 90),
    candle(103, 104.8, 102.8, 104.2, 100),
    candle(104.2, 105.05, 103.6, 104.7, 110), // ~equal high
    candle(104.7, 105, 103.4, 103.9, 100),
    candle(103.9, 104.5, 102.8, 103.4, 95),
    candle(103.4, 104.2, 102.2, 102.8, 90),
  ];
}

/** Equal lows practice chart. */
export function generateEqualLowsSeries(): LiquidityCandle[] {
  return [
    candle(108, 109.2, 107, 107.6, 70),
    candle(107.6, 108, 105.4, 105.9, 80),
    candle(105.9, 106.4, 104.2, 104.8, 85),
    candle(104.8, 105.2, 103, 103.5, 90),
    candle(103.5, 104.4, 102.8, 103.9, 95),
    candle(103.9, 105, 103.2, 104.5, 100),
    candle(104.5, 105.2, 103.4, 103.8, 95),
    candle(103.8, 104.2, 102.75, 103.1, 100),
    candle(103.1, 103.6, 102.7, 103.2, 110), // ~equal low
    candle(103.2, 104.4, 102.9, 104, 100),
    candle(104, 105.2, 103.6, 104.8, 95),
    candle(104.8, 106, 104.2, 105.5, 90),
  ];
}

/** Stop-hunt five-phase narrative. */
export function generateStopHuntSeries(): LiquidityCandle[] {
  return [
    candle(100, 101.2, 99.4, 100.8, 70),
    candle(100.8, 102.4, 100.4, 102, 90),
    candle(102, 103.6, 101.6, 103.1, 110),
    candle(103.1, 104.8, 102.8, 104.4, 130),
    candle(104.4, 105.6, 104, 105.1, 150),
    candle(105.1, 107.2, 104.9, 106.8, 220), // breakout
    candle(106.8, 107.4, 105.8, 106.2, 180),
    candle(106.2, 106.6, 103.2, 103.6, 280), // stops
    candle(103.6, 104, 101.4, 101.9, 260),
    candle(101.9, 102.4, 100.2, 100.8, 240),
    candle(100.8, 101.2, 98.6, 99.2, 220),
  ];
}

/** Range for sweep simulator. */
export function generateSweepRangeSeries(): LiquidityCandle[] {
  return [
    candle(100, 101.4, 99.2, 100.6, 80),
    candle(100.6, 102.2, 100.1, 101.8, 85),
    candle(101.8, 103, 101.2, 102.4, 90),
    candle(102.4, 103.2, 101.6, 102.1, 95),
    candle(102.1, 102.8, 100.8, 101.4, 90),
    candle(101.4, 102.2, 100.4, 100.9, 85),
    candle(100.9, 101.6, 99.8, 100.4, 90),
    candle(100.4, 101.8, 100, 101.2, 95),
    candle(101.2, 102.6, 100.8, 102, 100),
    candle(102, 103, 101.4, 102.2, 105),
  ];
}

export function appendBuySideSweep(base: LiquidityCandle[]): LiquidityCandle[] {
  const last = base[base.length - 1] ?? candle(102, 103, 101, 102);
  return [
    ...base,
    candle(last.close, 104.8, last.close - 0.4, 104.4, 240),
    candle(104.4, 104.6, 101.2, 101.6, 280),
    candle(101.6, 102, 100.4, 100.9, 200),
  ];
}

export function appendSellSideSweep(base: LiquidityCandle[]): LiquidityCandle[] {
  const last = base[base.length - 1] ?? candle(102, 103, 101, 102);
  return [
    ...base,
    candle(last.close, last.close + 0.3, 98.6, 99, 240),
    candle(99, 102.4, 98.4, 102, 280),
    candle(102, 103.6, 101.6, 103.2, 200),
  ];
}

/** Real breakout continuation. */
export function generateRealBreakoutSeries(): LiquidityCandle[] {
  return [
    candle(100, 101, 99.4, 100.5, 70),
    candle(100.5, 101.6, 100.1, 101.2, 80),
    candle(101.2, 102.2, 100.8, 101.8, 85),
    candle(101.8, 102.4, 101.2, 101.9, 90),
    candle(101.9, 102.6, 101.4, 102.1, 95),
    candle(102.1, 104.2, 102, 103.8, 180),
    candle(103.8, 105.4, 103.4, 105, 200),
    candle(105, 106.6, 104.6, 106.1, 210),
    candle(106.1, 107.4, 105.8, 107, 190),
  ];
}

/** Fake breakout / liquidity grab. */
export function generateFakeBreakoutSeries(): LiquidityCandle[] {
  return [
    candle(100, 101, 99.4, 100.5, 70),
    candle(100.5, 101.6, 100.1, 101.2, 80),
    candle(101.2, 102.2, 100.8, 101.8, 85),
    candle(101.8, 102.4, 101.2, 101.9, 90),
    candle(101.9, 102.6, 101.4, 102.1, 95),
    candle(102.1, 104.4, 102, 104, 220),
    candle(104, 104.3, 101.2, 101.5, 260),
    candle(101.5, 101.8, 100.2, 100.6, 200),
    candle(100.6, 101, 99.4, 99.8, 180),
  ];
}

export type ScenarioPhase = "before" | "during" | "after";

export interface TradingScenarioSeries {
  id: string;
  symbol: string;
  title: string;
  summary: string;
  before: LiquidityCandle[];
  during: LiquidityCandle[];
  after: LiquidityCandle[];
  zoneSide: "buy" | "sell";
  zonePriceHigh: number;
  zonePriceLow: number;
}

export const TRADING_SCENARIOS: readonly TradingScenarioSeries[] = [
  {
    id: "btc-bull-trap",
    symbol: "BTC",
    title: "BTC Bull Trap",
    summary: "Equal highs swept — longs become exit liquidity.",
    zoneSide: "buy",
    zonePriceHigh: 111.2,
    zonePriceLow: 109.6,
    before: generateBuySideSeries().slice(0, 8),
    during: generateBuySideSeries().slice(0, 10),
    after: generateBuySideSeries(),
  },
  {
    id: "eth-sweep",
    symbol: "ETH",
    title: "ETH Liquidity Sweep",
    summary: "Buy-side taken, then aggressive sell-side continuation.",
    zoneSide: "buy",
    zonePriceHigh: 110.4,
    zonePriceLow: 109.2,
    before: generateBuySideSeries().slice(0, 7),
    during: generateBuySideSeries().slice(0, 10),
    after: generateBuySideSeries(),
  },
  {
    id: "sol-support",
    symbol: "SOL",
    title: "SOL Support Sweep",
    summary: "Equal lows raided before the bounce.",
    zoneSide: "sell",
    zonePriceHigh: 101.2,
    zonePriceLow: 100.2,
    before: generateSellSideSeries().slice(0, 8),
    during: generateSellSideSeries().slice(0, 10),
    after: generateSellSideSeries(),
  },
  {
    id: "sui-stop-hunt",
    symbol: "SUI",
    title: "SUI Stop Hunt",
    summary: "Breakout bait → stop cascade → institutional reverse.",
    zoneSide: "buy",
    zonePriceHigh: 105.8,
    zonePriceLow: 104.8,
    before: generateStopHuntSeries().slice(0, 5),
    during: generateStopHuntSeries().slice(0, 8),
    after: generateStopHuntSeries(),
  },
];
