/**
 * Smart Money Concepts (SMC) overlay types.
 * Terminology aligns with docs/trading/market-structure.md and liquidity concepts.
 */

/** Base fields shared by all SMC overlays on the chart. */
export interface SmcOverlayBase {
  id: string;
  startIndex: number;
  endIndex: number;
  high: number;
  low: number;
  visible: boolean;
  label?: string;
}

/** Pivot in market structure (BOS / CHoCH context). */
export interface MarketStructurePoint {
  id: string;
  index: number;
  price: number;
  kind: "swing-high" | "swing-low";
  label?: string;
}

/** Pool of resting liquidity above or below price. */
export interface LiquidityZone {
  id: string;
  startIndex: number;
  endIndex: number;
  high: number;
  low: number;
  side: "buy-side" | "sell-side";
  swept?: boolean;
}

/** Institutional order block zone. */
export interface OrderBlock {
  id: string;
  startIndex?: number;
  endIndex?: number;
  high: number;
  low: number;
  polarity?: "bullish" | "bearish";
  mitigated?: boolean;
  /** Anchor index used by SmcEngine detection. */
  index?: number;
  /** Detection polarity alias used by SmcEngine. */
  direction?: "bullish" | "bearish";
}

/** Fair value gap (imbalance) between adjacent candles. */
export interface FairValueGap {
  id: string;
  startIndex: number;
  endIndex: number;
  high: number;
  low: number;
  filled?: boolean;
  /** Detection polarity used by SmcEngine. */
  direction?: "bullish" | "bearish";
}

/** Confirmed swing high pivot. */
export interface SwingHigh {
  id: string;
  index: number;
  price: number;
  time: number;
}

/** Confirmed swing low pivot. */
export interface SwingLow {
  id: string;
  index: number;
  price: number;
  time: number;
}

/** Horizontal support or resistance level. */
export interface SupportResistance {
  id: string;
  price: number;
  startIndex: number;
  endIndex: number;
  kind: "support" | "resistance";
  touches: number;
}

/** Equal highs — liquidity resting above. */
export interface EqualHigh {
  id: string;
  indices: number[];
  price: number;
  tolerance: number;
}

/** Equal lows — liquidity resting below. */
export interface EqualLow {
  id: string;
  indices: number[];
  price: number;
  tolerance: number;
}

/** Failed order block that flips polarity after sweep. */
export interface BreakerBlock {
  id: string;
  startIndex: number;
  endIndex: number;
  high: number;
  low: number;
  origin: "bullish" | "bearish";
}

/** Order block that has been traded through (mitigated). */
export interface MitigationBlock {
  id: string;
  startIndex: number;
  endIndex: number;
  high: number;
  low: number;
  mitigatedAtIndex: number;
}

/** Premium / discount relative to dealing range equilibrium. */
export interface PremiumDiscountZone {
  id: string;
  startIndex: number;
  endIndex: number;
  high: number;
  low: number;
  equilibrium: number;
  zone: "premium" | "discount" | "equilibrium";
}

/** Supply zone — area of expected selling interest. */
export interface SupplyZone {
  id: string;
  startIndex: number;
  endIndex: number;
  high: number;
  low: number;
  strength: number;
}

/** Demand zone — area of expected buying interest. */
export interface DemandZone {
  id: string;
  startIndex: number;
  endIndex: number;
  high: number;
  low: number;
  strength: number;
}

/** Toggleable SMC overlay categories for `buildOverlays` / UI panels. */
export type SmcToggleId =
  | "swing-high"
  | "swing-low"
  | "liquidity"
  | "equal-high"
  | "equal-low"
  | "fvg"
  | "order-block"
  | "breaker-block"
  | "mitigation-block"
  | "premium-discount"
  | "supply"
  | "demand"
  | "support-resistance";

/** @deprecated Prefer granular SmcToggleId values. */
export type LegacySmcToggleId = "swings" | "equalLevels" | "fvg" | "orderBlocks";

/** Union of all SMC overlay kind identifiers. */
export type SmcOverlayId =
  | "market-structure-point"
  | "liquidity-zone"
  | "order-block"
  | "fair-value-gap"
  | "swing-high"
  | "swing-low"
  | "support-resistance"
  | "equal-high"
  | "equal-low"
  | "breaker-block"
  | "mitigation-block"
  | "premium-discount"
  | "supply-zone"
  | "demand-zone";

/** Discriminated union of renderable SMC overlays. */
export type SmcOverlay =
  | (SmcOverlayBase & { kind: "market-structure-point"; point: MarketStructurePoint })
  | (SmcOverlayBase & { kind: "liquidity-zone"; side: "buy-side" | "sell-side"; swept?: boolean })
  | (SmcOverlayBase & { kind: "order-block"; polarity: "bullish" | "bearish"; mitigated?: boolean })
  | (SmcOverlayBase & { kind: "fair-value-gap"; filled?: boolean })
  | (SmcOverlayBase & { kind: "swing-high"; price: number; time: number })
  | (SmcOverlayBase & { kind: "swing-low"; price: number; time: number })
  | (SmcOverlayBase & { kind: "support-resistance"; price: number; srKind: "support" | "resistance"; touches: number })
  | (SmcOverlayBase & { kind: "equal-high"; indices: number[]; price: number; tolerance: number })
  | (SmcOverlayBase & { kind: "equal-low"; indices: number[]; price: number; tolerance: number })
  | (SmcOverlayBase & { kind: "breaker-block"; origin: "bullish" | "bearish" })
  | (SmcOverlayBase & { kind: "mitigation-block"; mitigatedAtIndex: number })
  | (SmcOverlayBase & { kind: "premium-discount"; equilibrium: number; zone: "premium" | "discount" | "equilibrium" })
  | (SmcOverlayBase & { kind: "supply-zone"; strength: number })
  | (SmcOverlayBase & { kind: "demand-zone"; strength: number });

/** Equal highs/lows cluster from swing detection. */
export interface EqualLevel {
  id: string;
  kind: "equal-highs" | "equal-lows";
  price: number;
  indices: number[];
}

/** Runtime overlay union produced by SmcEngine (engine-internal shape). */
export type EngineSmcOverlay =
  | { kind: "swing-high"; point: import("./swing").SwingPoint }
  | { kind: "swing-low"; point: import("./swing").SwingPoint }
  | { kind: "equal-level"; level: EqualLevel }
  | { kind: "fvg"; gap: FairValueGap }
  | { kind: "order-block"; block: OrderBlock };
