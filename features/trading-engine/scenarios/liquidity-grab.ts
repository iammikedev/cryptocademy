import type { Scenario } from "../types/scenario";
import { buildCandlesFromSteps, repeatSteps, tags } from "./generators";

export function createLiquidityGrabScenario(): Scenario {
  const steps = [
    ...repeatSteps({ returnPct: 0.0018, volume: 350 }, 16),
    { returnPct: -0.001, volume: 300, tags: tags("swing-low") },
    ...repeatSteps({ returnPct: 0.0015, volume: 340 }, 8),
    {
      returnPct: -0.0045,
      volume: 880,
      wickDown: 0.006,
      tags: tags("liquidity", "equal-lows", "volume-spike"),
    },
    { returnPct: 0.0035, volume: 720, tags: tags("mitigation") },
    ...repeatSteps({ returnPct: 0.0022, volume: 480 }, 12),
  ];

  const candles = buildCandlesFromSteps(steps, { startPrice: 42_800, seed: 303 });
  const sweepIndex = 25;
  const sweepLow = candles[sweepIndex]?.low ?? 0;

  return {
    meta: {
      id: "liquidity-grab",
      title: "Liquidity Grab",
      description: "Stops are run below a swing low before price reverses higher.",
      archetype: "liquidity-grab",
      symbol: "BTCUSDT",
      timeframe: "5m",
      difficulty: "intermediate",
      tags: ["liquidity", "sweep", "reversal"],
      seed: 303,
    },
    candles,
    annotations: [
      {
        id: "lg-liq",
        kind: "horizontal-line",
        appearAt: 16,
        from: { index: 16, price: candles[16]?.low ?? 0 },
        label: "Buy-side liquidity pool",
        animation: "fade",
        style: { stroke: "var(--chart-liquidity)", dash: [4, 4] },
      },
      {
        id: "lg-zone",
        kind: "highlight",
        appearAt: sweepIndex,
        from: { index: sweepIndex - 1, price: candles[sweepIndex - 1]?.close ?? sweepLow },
        to: { index: sweepIndex, price: sweepLow },
        label: "Sweep",
        animation: "glow",
        style: { fill: "var(--chart-liquidity)" },
      },
      {
        id: "lg-arrow",
        kind: "arrow",
        appearAt: sweepIndex + 1,
        from: { index: sweepIndex, price: sweepLow },
        to: { index: sweepIndex + 2, price: candles[sweepIndex + 2]?.high ?? 0 },
        label: "Reclaim",
        animation: "fade",
      },
    ],
    events: [
      {
        id: "lg-e1",
        index: 16,
        type: "narration",
        payload: "Equal lows often harbor resting liquidity.",
      },
      {
        id: "lg-e2",
        index: sweepIndex,
        type: "highlight",
        payload: "Liquidity grab — wick through, then reclaim.",
      },
    ],
    checkpoints: [
      {
        id: "lg-cp-1",
        index: 16,
        title: "Spot liquidity",
        description: "Where are stops likely resting?",
        expectedAction: "mark-liquidity",
      },
      {
        id: "lg-cp-2",
        index: sweepIndex + 1,
        title: "Wait for reclaim",
        description: "Do not chase the sweep; wait for displacement back inside.",
        expectedAction: "wait",
      },
    ],
  };
}
