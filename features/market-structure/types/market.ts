/**
 * Market Structure module types — educational OHLC + structure labels.
 * Aligns with docs/trading/market-structure.md and docs/trading/bos-choch.md.
 */

export type StructureLabel = "HH" | "HL" | "LH" | "LL" | "BOS" | "CHOCH";

export type MarketBias = "bullish" | "bearish" | "range";

export type TrendPhase = "continuation" | "reversal" | "compression";

export interface OhlcBar {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface StructureMarker {
  id: string;
  index: number;
  price: number;
  label: StructureLabel;
  /** Optional secondary price for zones / break levels. */
  level?: number;
}

export interface LiquidityZone {
  id: string;
  startIndex: number;
  endIndex: number;
  high: number;
  low: number;
  kind: "equal-highs" | "equal-lows" | "support" | "resistance";
}

export interface GeneratedMarket {
  symbol: string;
  timeframe: string;
  candles: OhlcBar[];
  markers: StructureMarker[];
  zones: LiquidityZone[];
  bias: MarketBias;
  seed: number;
}

export type ClickTargetKind = "HH" | "HL" | "LH" | "LL" | "BOS" | "CHOCH";

export interface ClickPracticeTarget {
  id: string;
  index: number;
  price: number;
  kind: ClickTargetKind;
}
