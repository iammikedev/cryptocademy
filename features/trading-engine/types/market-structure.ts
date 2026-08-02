/**
 * Market structure detection result types.
 * Terminology aligns with docs/trading/market-structure.md.
 */

export type SwingKind = "swing-high" | "swing-low";

export type StructureLabel = "HH" | "HL" | "LH" | "LL";

export type MarketBias = "bullish" | "bearish" | "range";

export interface SwingPoint {
  index: number;
  price: number;
  time: number;
  kind: SwingKind;
}

export interface StructurePoint extends SwingPoint {
  label: StructureLabel;
}

export interface MarketStructureSnapshot {
  swings: SwingPoint[];
  structure: StructurePoint[];
  bias: MarketBias;
  lastSwingHigh: SwingPoint | null;
  lastSwingLow: SwingPoint | null;
}
