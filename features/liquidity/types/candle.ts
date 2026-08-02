/** OHLC candle used by the liquidity academy SVG engine. */
export interface LiquidityCandle {
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

export type LiquiditySide = "buy" | "sell";

export interface LiquidityZoneDef {
  id: string;
  side: LiquiditySide;
  /** Price band (high >= low). */
  priceHigh: number;
  priceLow: number;
  /** Inclusive candle index range for zone width. */
  fromIndex: number;
  toIndex: number;
  label?: string;
  pulse?: boolean;
}

export interface StopLossMarkerDef {
  id: string;
  side: LiquiditySide;
  price: number;
  index: number;
  triggered?: boolean;
}

export interface ChartLabelDef {
  id: string;
  text: string;
  index: number;
  price: number;
  tone?: "neutral" | "bullish" | "bearish" | "liquidity";
}

export interface ChartArrowDef {
  id: string;
  fromIndex: number;
  fromPrice: number;
  toIndex: number;
  toPrice: number;
  tone?: "bullish" | "bearish" | "neutral";
}
