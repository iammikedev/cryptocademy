/**
 * Overlay helpers — SMC visibility contracts for UI panels.
 * Rendering lives in `canvas/layers/`; detection in `core/smc-engine.ts`.
 */

import type { SmcToggleId } from "../types/smc";

/** Default SMC overlay visibility (education-friendly subset on). */
export const DEFAULT_SMC_TOGGLES: Record<SmcToggleId, boolean> = {
  "swing-high": true,
  "swing-low": true,
  liquidity: true,
  "equal-high": true,
  "equal-low": true,
  fvg: true,
  "order-block": true,
  "breaker-block": false,
  "mitigation-block": false,
  "premium-discount": false,
  supply: false,
  demand: false,
  "support-resistance": true,
};

/** Human labels for SMC toggle panels. */
export const SMC_TOGGLE_LABELS: Record<SmcToggleId, string> = {
  "swing-high": "Swing High",
  "swing-low": "Swing Low",
  liquidity: "Liquidity",
  "equal-high": "Equal High",
  "equal-low": "Equal Low",
  fvg: "Fair Value Gap",
  "order-block": "Order Block",
  "breaker-block": "Breaker Block",
  "mitigation-block": "Mitigation Block",
  "premium-discount": "Premium / Discount",
  supply: "Supply",
  demand: "Demand",
  "support-resistance": "Support / Resistance",
};

export const SMC_TOGGLE_ORDER: SmcToggleId[] = [
  "swing-high",
  "swing-low",
  "liquidity",
  "equal-high",
  "equal-low",
  "fvg",
  "order-block",
  "breaker-block",
  "mitigation-block",
  "premium-discount",
  "supply",
  "demand",
  "support-resistance",
];
