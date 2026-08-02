import type { LiquidityCandle, LiquidityZoneDef } from "../types";
import {
  appendBuySideSweep,
  appendSellSideSweep,
  generateSweepRangeSeries,
} from "../utils/generate-candles";

export type SweepMode = "idle" | "buy" | "sell";

export interface SweepState {
  mode: SweepMode;
  candles: LiquidityCandle[];
  zones: LiquidityZoneDef[];
  message: string;
}

export function createIdleSweepState(): SweepState {
  const candles = generateSweepRangeSeries();
  return {
    mode: "idle",
    candles,
    zones: [
      {
        id: "range-high",
        side: "buy",
        priceHigh: 103.3,
        priceLow: 102.8,
        fromIndex: 2,
        toIndex: candles.length - 1,
        label: "Buy-side",
        pulse: true,
      },
      {
        id: "range-low",
        side: "sell",
        priceHigh: 100.2,
        priceLow: 99.7,
        fromIndex: 0,
        toIndex: candles.length - 1,
        label: "Sell-side",
        pulse: true,
      },
    ],
    message: "Range built. Choose a side to sweep.",
  };
}

export function sweepBuySide(): SweepState {
  const base = generateSweepRangeSeries();
  const candles = appendBuySideSweep(base);
  return {
    mode: "buy",
    candles,
    zones: [
      {
        id: "swept-bsl",
        side: "buy",
        priceHigh: 103.3,
        priceLow: 102.8,
        fromIndex: 2,
        toIndex: candles.length - 1,
        label: "Swept BSL",
        pulse: true,
      },
    ],
    message: "Buy-side taken — rejection often follows when the close fails to hold.",
  };
}

export function sweepSellSide(): SweepState {
  const base = generateSweepRangeSeries();
  const candles = appendSellSideSweep(base);
  return {
    mode: "sell",
    candles,
    zones: [
      {
        id: "swept-ssl",
        side: "sell",
        priceHigh: 100.2,
        priceLow: 99.7,
        fromIndex: 0,
        toIndex: candles.length - 1,
        label: "Swept SSL",
        pulse: true,
      },
    ],
    message: "Sell-side taken — watch for absorption and a snap back into the range.",
  };
}
