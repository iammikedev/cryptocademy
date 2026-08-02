import type { Scenario } from "../types/scenario";
import { buildCandlesFromSteps, repeatSteps, tags } from "./generators";

/** Bullish trend continuation with EMA alignment and a pullback HL. */
export function createTrendContinuationScenario(): Scenario {
  const steps = [
    ...repeatSteps({ returnPct: 0.0025, volume: 400 }, 18),
    ...repeatSteps({ returnPct: -0.0012, volume: 320, tags: tags("swing-low") }, 6),
    { returnPct: -0.0008, volume: 280, tags: tags("swing-low", "support") },
    ...repeatSteps({ returnPct: 0.003, volume: 520 }, 14),
    { returnPct: 0.004, volume: 780, tags: tags("bos", "volume-spike") },
    ...repeatSteps({ returnPct: 0.002, volume: 450 }, 10),
  ];

  const candles = buildCandlesFromSteps(steps, { startPrice: 64_200, seed: 101 });

  return {
    meta: {
      id: "trend-continuation",
      title: "Trend Continuation",
      description: "Higher highs and higher lows resume after a shallow pullback.",
      archetype: "trend-continuation",
      symbol: "BTCUSDT",
      timeframe: "5m",
      difficulty: "intro",
      tags: ["structure", "trend", "HL"],
      seed: 101,
    },
    candles,
    annotations: [
      {
        id: "tc-trend",
        kind: "trend-line",
        appearAt: 20,
        from: { index: 2, price: candles[2]?.low ?? 0 },
        to: { index: 40, price: candles[40]?.low ?? 0 },
        label: "Rising structure",
        animation: "draw",
        style: { stroke: "var(--chart-trend)", strokeWidth: 1.5 },
      },
      {
        id: "tc-bos",
        kind: "arrow",
        appearAt: 39,
        from: { index: 38, price: candles[38]?.low ?? 0 },
        to: { index: 39, price: candles[39]?.high ?? 0 },
        label: "BOS",
        animation: "fade",
      },
      {
        id: "tc-callout",
        kind: "callout",
        appearAt: 25,
        from: { index: 25, price: candles[25]?.low ?? 0 },
        label: "HL pullback",
        offset: { x: 8, y: 18 },
        animation: "fade",
      },
    ],
    events: [
      {
        id: "tc-start",
        index: 0,
        type: "narration",
        payload: "Watch the sequence of higher highs and higher lows.",
      },
      {
        id: "tc-bos-event",
        index: 39,
        type: "highlight",
        payload: "Break of structure confirms continuation.",
      },
    ],
    checkpoints: [
      {
        id: "tc-cp-1",
        index: 24,
        title: "Identify the pullback",
        description: "Mark the higher low that preserves bullish structure.",
        expectedAction: "identify-structure",
      },
      {
        id: "tc-cp-2",
        index: 39,
        title: "Confirm continuation",
        description: "BOS through the prior swing high.",
        expectedAction: "observe",
      },
    ],
  };
}
