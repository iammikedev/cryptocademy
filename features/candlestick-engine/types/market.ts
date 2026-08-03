/**
 * Core market types for the candlestick engine.
 * Terminology aligns with docs/trading/ — educational simulation only.
 */

/** Open-high-low-close price tuple. */
export interface OHLC {
  open: number;
  high: number;
  low: number;
  close: number;
}

/** Bar volume — scalar for simplicity in chart rendering. */
export type Volume = number;

/** Body direction of a closed candle. */
export type CandleTrend = "bullish" | "bearish" | "doji";

/**
 * Full OHLCV candle.
 * `time` is Unix epoch milliseconds.
 */
export interface Candle extends OHLC {
  time: number;
  volume: Volume;
  id?: string;
  tags?: string[];
}

/** Candle with replay growth progress (0–1) for the forming bar. */
export interface InterpolatedCandle extends Candle {
  progress: number;
}

/** Trade side — long or short in simulated futures context. */
export type TradeSide = "long" | "short";

/** Lifecycle status of a simulated trade. */
export type TradeStatus = "open" | "closed" | "stopped" | "taken";

/**
 * Simulated futures trade record.
 * Index fields reference positions in the candle series.
 */
export interface Trade {
  id: string;
  side: TradeSide;
  entryPrice: number;
  size: number;
  stopLoss?: number;
  takeProfit?: number;
  entryIndex: number;
  entryTime: number;
  exitPrice?: number;
  exitIndex?: number;
  exitTime?: number;
  status: TradeStatus;
  pnl?: number;
  rr?: number;
}

/**
 * Open position snapshot derived from an active trade.
 */
export interface Position {
  tradeId: string;
  side: TradeSide;
  entryPrice: number;
  size: number;
  stopLoss: number;
  takeProfit: number;
  unrealizedPnl: number;
  realizedPnl: number;
  riskAmount: number;
  riskPercent: number;
}

/**
 * True when close >= open (includes doji as non-bearish for volume coloring).
 */
export function isBullish(candle: Pick<OHLC, "open" | "close">): boolean {
  return candle.close >= candle.open;
}

/**
 * Derive bullish / bearish / doji from OHLC body.
 */
export function candleTrend(candle: Pick<OHLC, "open" | "close">): CandleTrend {
  const delta = candle.close - candle.open;
  if (Math.abs(delta) < Number.EPSILON) return "doji";
  return delta > 0 ? "bullish" : "bearish";
}
