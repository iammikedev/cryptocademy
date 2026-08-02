export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

export type ChartOverlayKind = "fvg" | "order-block" | "liquidity" | "vwap";

export interface ChartOverlay {
  id: string;
  kind: ChartOverlayKind;
  startTime: number;
  endTime: number;
  priceHigh: number;
  priceLow: number;
  label?: string;
}
