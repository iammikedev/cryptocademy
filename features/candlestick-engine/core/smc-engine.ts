import {
  DEFAULT_EQUAL_LEVEL_TOLERANCE,
  DEFAULT_SWING_LOOKBACK,
} from "../utils/constants";
import type { Candle } from "../types/market";
import type { SmcOverlay, SmcToggleId } from "../types/smc";
import type { SwingPoint, SwingSet } from "../types/swing";

const IMPULSE_BODY_MULTIPLIER = 1.5;

/**
 * Smart Money Concepts heuristics for educational overlays.
 * Deterministic, simplified — not institutional-grade detection.
 */
export class SmcEngine {
  detectSwings(candles: Candle[], lookback = DEFAULT_SWING_LOOKBACK): SwingSet {
    const highs: SwingPoint[] = [];
    const lows: SwingPoint[] = [];

    if (candles.length === 0 || lookback < 1) {
      return { highs, lows };
    }

    for (let i = lookback; i < candles.length - lookback; i += 1) {
      const candle = candles[i];
      if (!candle) continue;

      let isSwingHigh = true;
      let isSwingLow = true;

      for (let j = i - lookback; j <= i + lookback; j += 1) {
        if (j === i) continue;
        const neighbor = candles[j];
        if (!neighbor) continue;

        if (neighbor.high >= candle.high) isSwingHigh = false;
        if (neighbor.low <= candle.low) isSwingLow = false;
      }

      if (isSwingHigh) {
        highs.push({
          index: i,
          price: candle.high,
          time: candle.time,
          kind: "swing-high",
        });
      }

      if (isSwingLow) {
        lows.push({
          index: i,
          price: candle.low,
          time: candle.time,
          kind: "swing-low",
        });
      }
    }

    return { highs, lows };
  }

  detectEqualLevels(
    swings: SwingSet,
    tolerancePct = DEFAULT_EQUAL_LEVEL_TOLERANCE,
  ): Array<{ kind: "equal-high" | "equal-low"; price: number; indices: number[]; tolerance: number }> {
    const levels: Array<{
      kind: "equal-high" | "equal-low";
      price: number;
      indices: number[];
      tolerance: number;
    }> = [];

    for (const cluster of this.clusterSwings(swings.highs, tolerancePct)) {
      levels.push({ kind: "equal-high", ...cluster });
    }
    for (const cluster of this.clusterSwings(swings.lows, tolerancePct)) {
      levels.push({ kind: "equal-low", ...cluster });
    }

    return levels;
  }

  detectFvg(candles: Candle[]): Array<{
    startIndex: number;
    endIndex: number;
    high: number;
    low: number;
  }> {
    const gaps: Array<{ startIndex: number; endIndex: number; high: number; low: number }> = [];

    for (let i = 2; i < candles.length; i += 1) {
      const c0 = candles[i - 2];
      const c2 = candles[i];
      if (!c0 || !c2) continue;

      if (c2.low > c0.high) {
        gaps.push({ startIndex: i - 2, endIndex: i, high: c2.low, low: c0.high });
      }

      if (c2.high < c0.low) {
        gaps.push({ startIndex: i - 2, endIndex: i, high: c0.low, low: c2.high });
      }
    }

    return gaps;
  }

  detectOrderBlocks(
    candles: Candle[],
    swings: SwingSet,
  ): Array<{ startIndex: number; endIndex: number; high: number; low: number; polarity: "bullish" | "bearish" }> {
    const blocks: Array<{
      startIndex: number;
      endIndex: number;
      high: number;
      low: number;
      polarity: "bullish" | "bearish";
    }> = [];

    const swingIndices = new Set([
      ...swings.highs.map((s) => s.index),
      ...swings.lows.map((s) => s.index),
    ]);

    for (let i = 2; i < candles.length; i += 1) {
      if (!swingIndices.has(i)) continue;

      const impulse = candles[i];
      const opposite = candles[i - 2];
      if (!impulse || !opposite) continue;

      const body = Math.abs(impulse.close - impulse.open);
      const avgBody = this.averageBody(candles, i, 5);
      if (avgBody === 0 || body < avgBody * IMPULSE_BODY_MULTIPLIER) continue;

      const blockIndex = i - 2;

      if (impulse.close > impulse.open && opposite.close < opposite.open) {
        blocks.push({
          startIndex: blockIndex,
          endIndex: blockIndex,
          high: opposite.high,
          low: opposite.low,
          polarity: "bullish",
        });
      }

      if (impulse.close < impulse.open && opposite.close > opposite.open) {
        blocks.push({
          startIndex: blockIndex,
          endIndex: blockIndex,
          high: opposite.high,
          low: opposite.low,
          polarity: "bearish",
        });
      }
    }

    return blocks;
  }

  buildOverlays(
    candles: Candle[],
    toggles: Partial<Record<SmcToggleId, boolean>>,
  ): SmcOverlay[] {
    const isEnabled = (id: SmcToggleId): boolean => toggles[id] !== false;
    const overlays: SmcOverlay[] = [];
    const swings = this.detectSwings(candles);
    const equalLevels = this.detectEqualLevels(swings);
    const orderBlocks = this.detectOrderBlocks(candles, swings);
    const lastIndex = Math.max(candles.length - 1, 0);

    if (isEnabled("swing-high")) {
      for (const point of swings.highs) {
        overlays.push({
          id: `swing-high-${point.index}`,
          kind: "swing-high",
          startIndex: point.index,
          endIndex: point.index,
          high: point.price,
          low: point.price,
          visible: true,
          price: point.price,
          time: point.time,
        });
      }
    }

    if (isEnabled("swing-low")) {
      for (const point of swings.lows) {
        overlays.push({
          id: `swing-low-${point.index}`,
          kind: "swing-low",
          startIndex: point.index,
          endIndex: point.index,
          high: point.price,
          low: point.price,
          visible: true,
          price: point.price,
          time: point.time,
        });
      }
    }

    for (const level of equalLevels) {
      const toggleId: SmcToggleId =
        level.kind === "equal-high" ? "equal-high" : "equal-low";
      if (!isEnabled(toggleId)) continue;

      overlays.push({
        id: `${level.kind}-${level.indices.join("-")}`,
        kind: level.kind,
        startIndex: Math.min(...level.indices),
        endIndex: Math.max(...level.indices),
        high: level.price,
        low: level.price,
        visible: true,
        indices: level.indices,
        price: level.price,
        tolerance: level.tolerance,
      });

      // Equal highs/lows are educational proxies for resting liquidity pools.
      if (isEnabled("liquidity")) {
        overlays.push({
          id: `liquidity-${level.kind}-${level.indices.join("-")}`,
          kind: "liquidity-zone",
          startIndex: Math.min(...level.indices),
          endIndex: lastIndex,
          high: level.price * 1.0005,
          low: level.price * 0.9995,
          visible: true,
          side: level.kind === "equal-high" ? "buy-side" : "sell-side",
          swept: false,
          label: level.kind === "equal-high" ? "Buy-side liquidity" : "Sell-side liquidity",
        });
      }
    }

    if (isEnabled("fvg")) {
      for (const gap of this.detectFvg(candles)) {
        overlays.push({
          id: `fvg-${gap.startIndex}-${gap.endIndex}`,
          kind: "fair-value-gap",
          startIndex: gap.startIndex,
          endIndex: gap.endIndex,
          high: gap.high,
          low: gap.low,
          visible: true,
          filled: false,
        });
      }
    }

    for (const block of orderBlocks) {
      if (isEnabled("order-block")) {
        overlays.push({
          id: `ob-${block.startIndex}-${block.polarity}`,
          kind: "order-block",
          startIndex: block.startIndex,
          endIndex: block.endIndex,
          high: block.high,
          low: block.low,
          visible: true,
          polarity: block.polarity,
          mitigated: false,
        });
      }

      if (isEnabled("supply") && block.polarity === "bearish") {
        overlays.push({
          id: `supply-${block.startIndex}`,
          kind: "supply-zone",
          startIndex: block.startIndex,
          endIndex: block.endIndex,
          high: block.high,
          low: block.low,
          visible: true,
          strength: 1,
          label: "Supply",
        });
      }

      if (isEnabled("demand") && block.polarity === "bullish") {
        overlays.push({
          id: `demand-${block.startIndex}`,
          kind: "demand-zone",
          startIndex: block.startIndex,
          endIndex: block.endIndex,
          high: block.high,
          low: block.low,
          visible: true,
          strength: 1,
          label: "Demand",
        });
      }

      // Educational breaker / mitigation: prior block after a later impulse.
      if (isEnabled("breaker-block") && block.endIndex < lastIndex - 3) {
        overlays.push({
          id: `breaker-${block.startIndex}`,
          kind: "breaker-block",
          startIndex: block.startIndex,
          endIndex: Math.min(block.endIndex + 4, lastIndex),
          high: block.high,
          low: block.low,
          visible: true,
          origin: block.polarity,
          label: "Breaker",
        });
      }

      if (isEnabled("mitigation-block")) {
        overlays.push({
          id: `mitigation-${block.startIndex}`,
          kind: "mitigation-block",
          startIndex: block.startIndex,
          endIndex: block.endIndex,
          high: block.high,
          low: block.low,
          visible: true,
          mitigatedAtIndex: block.endIndex,
          label: "Mitigation",
        });
      }
    }

    if (isEnabled("support-resistance")) {
      for (const point of swings.highs.slice(-6)) {
        overlays.push({
          id: `resistance-${point.index}`,
          kind: "support-resistance",
          startIndex: point.index,
          endIndex: lastIndex,
          high: point.price,
          low: point.price,
          visible: true,
          price: point.price,
          srKind: "resistance",
          touches: 1,
        });
      }
      for (const point of swings.lows.slice(-6)) {
        overlays.push({
          id: `support-${point.index}`,
          kind: "support-resistance",
          startIndex: point.index,
          endIndex: lastIndex,
          high: point.price,
          low: point.price,
          visible: true,
          price: point.price,
          srKind: "support",
          touches: 1,
        });
      }
    }

    if (isEnabled("premium-discount") && swings.highs.length > 0 && swings.lows.length > 0) {
      const recentHigh = Math.max(...swings.highs.slice(-5).map((p) => p.price));
      const recentLow = Math.min(...swings.lows.slice(-5).map((p) => p.price));
      const mid = (recentHigh + recentLow) / 2;
      const start = Math.max(0, lastIndex - 40);
      overlays.push({
        id: `premium-${start}`,
        kind: "premium-discount",
        startIndex: start,
        endIndex: lastIndex,
        high: recentHigh,
        low: mid,
        visible: true,
        equilibrium: mid,
        zone: "premium",
        label: "Premium",
      });
      overlays.push({
        id: `discount-${start}`,
        kind: "premium-discount",
        startIndex: start,
        endIndex: lastIndex,
        high: mid,
        low: recentLow,
        visible: true,
        equilibrium: mid,
        zone: "discount",
        label: "Discount",
      });
    }

    return overlays;
  }

  private clusterSwings(
    points: SwingPoint[],
    tolerancePct: number,
  ): Array<{ price: number; indices: number[]; tolerance: number }> {
    if (points.length < 2) return [];

    const sorted = [...points].sort((a, b) => a.price - b.price);
    const clusters: SwingPoint[][] = [];
    let current: SwingPoint[] = [sorted[0]!];

    for (let i = 1; i < sorted.length; i += 1) {
      const point = sorted[i]!;
      const anchor = current[0]!;
      const tolerance = anchor.price * tolerancePct;

      if (Math.abs(point.price - anchor.price) <= tolerance) {
        current.push(point);
      } else {
        if (current.length >= 2) clusters.push(current);
        current = [point];
      }
    }

    if (current.length >= 2) clusters.push(current);

    return clusters.map((cluster) => {
      const avgPrice = cluster.reduce((sum, p) => sum + p.price, 0) / cluster.length;
      return {
        price: avgPrice,
        indices: cluster.map((p) => p.index),
        tolerance: avgPrice * tolerancePct,
      };
    });
  }

  private averageBody(candles: Candle[], endIndex: number, window: number): number {
    let sum = 0;
    let count = 0;
    const start = Math.max(0, endIndex - window);

    for (let i = start; i < endIndex; i += 1) {
      const c = candles[i];
      if (!c) continue;
      sum += Math.abs(c.close - c.open);
      count += 1;
    }

    return count > 0 ? sum / count : 0;
  }
}
