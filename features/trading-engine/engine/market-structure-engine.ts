import { DEFAULT_SWING_LOOKBACK } from "./constants";
import type { EngineCandle } from "../types/candle";
import type {
  MarketBias,
  MarketStructureSnapshot,
  StructureLabel,
  StructurePoint,
  SwingPoint,
} from "../types/market-structure";

/**
 * Market structure engine — detects swing highs/lows and HH/HL/LH/LL labels.
 * Educational heuristic only; lookback is configurable.
 */
export class MarketStructureEngine {
  detect(
    candles: EngineCandle[],
    lookback: number = DEFAULT_SWING_LOOKBACK,
  ): MarketStructureSnapshot {
    const swings = this.findSwings(candles, lookback);
    const structure = this.labelStructure(swings);
    const bias = this.resolveBias(structure);

    let lastSwingHigh: SwingPoint | null = null;
    let lastSwingLow: SwingPoint | null = null;
    for (const swing of swings) {
      if (swing.kind === "swing-high") lastSwingHigh = swing;
      if (swing.kind === "swing-low") lastSwingLow = swing;
    }

    return { swings, structure, bias, lastSwingHigh, lastSwingLow };
  }

  private findSwings(candles: EngineCandle[], lookback: number): SwingPoint[] {
    const swings: SwingPoint[] = [];
    if (candles.length < lookback * 2 + 1) return swings;

    for (let i = lookback; i < candles.length - lookback; i += 1) {
      const candle = candles[i];
      if (!candle) continue;

      let isHigh = true;
      let isLow = true;

      for (let j = 1; j <= lookback; j += 1) {
        const left = candles[i - j];
        const right = candles[i + j];
        if (!left || !right) {
          isHigh = false;
          isLow = false;
          break;
        }
        if (left.high >= candle.high || right.high >= candle.high) isHigh = false;
        if (left.low <= candle.low || right.low <= candle.low) isLow = false;
      }

      if (isHigh) {
        swings.push({ index: i, price: candle.high, time: candle.time, kind: "swing-high" });
      }
      if (isLow) {
        swings.push({ index: i, price: candle.low, time: candle.time, kind: "swing-low" });
      }
    }

    return swings.sort((a, b) => a.index - b.index);
  }

  private labelStructure(swings: SwingPoint[]): StructurePoint[] {
    const labeled: StructurePoint[] = [];
    let lastHigh: SwingPoint | null = null;
    let lastLow: SwingPoint | null = null;

    for (const swing of swings) {
      if (swing.kind === "swing-high") {
        if (lastHigh) {
          const label: StructureLabel = swing.price > lastHigh.price ? "HH" : "LH";
          labeled.push({ ...swing, label });
        }
        lastHigh = swing;
      } else {
        if (lastLow) {
          const label: StructureLabel = swing.price > lastLow.price ? "HL" : "LL";
          labeled.push({ ...swing, label });
        }
        lastLow = swing;
      }
    }

    return labeled;
  }

  private resolveBias(structure: StructurePoint[]): MarketBias {
    if (structure.length < 2) return "range";

    const recent = structure.slice(-4);
    let bullish = 0;
    let bearish = 0;

    for (const point of recent) {
      if (point.label === "HH" || point.label === "HL") bullish += 1;
      if (point.label === "LH" || point.label === "LL") bearish += 1;
    }

    if (bullish >= bearish + 2) return "bullish";
    if (bearish >= bullish + 2) return "bearish";
    return "range";
  }
}
