import type { Scenario } from "../types/scenario";
import { buildCandlesFromSteps, repeatSteps, tags } from "./generators";

export function createReversalScenario(): Scenario {
  const steps = [
    ...repeatSteps({ returnPct: 0.0028, volume: 400 }, 20),
    { returnPct: 0.001, volume: 360, tags: tags("swing-high") },
    { returnPct: -0.0035, volume: 700, tags: tags("choch", "volume-spike") },
    ...repeatSteps({ returnPct: -0.0015, volume: 380 }, 6),
    { returnPct: 0.0012, volume: 320, tags: tags("order-block") },
    { returnPct: -0.004, volume: 820, tags: tags("bos", "volume-spike") },
    ...repeatSteps({ returnPct: -0.0022, volume: 450 }, 12),
  ];

  const candles = buildCandlesFromSteps(steps, { startPrice: 3_420, seed: 505 });

  return {
    meta: {
      id: "reversal",
      title: "Reversal",
      description: "Bullish trend fails — CHOCH then BOS confirm a bearish shift.",
      archetype: "reversal",
      symbol: "ETHUSDT",
      timeframe: "15m",
      difficulty: "intermediate",
      tags: ["CHOCH", "BOS", "reversal"],
      seed: 505,
    },
    candles,
    annotations: [
      {
        id: "rv-choch",
        kind: "callout",
        appearAt: 21,
        from: { index: 21, price: candles[21]?.high ?? 0 },
        label: "CHOCH",
        offset: { x: -10, y: -14 },
        animation: "fade",
      },
      {
        id: "rv-ob",
        kind: "rectangle",
        appearAt: 28,
        from: { index: 27, price: candles[27]?.high ?? 0 },
        to: { index: 28, price: candles[28]?.low ?? 0 },
        label: "Bearish OB",
        animation: "fade",
        style: { fill: "var(--chart-ob)" },
      },
      {
        id: "rv-bos",
        kind: "arrow",
        appearAt: 29,
        from: { index: 28, price: candles[28]?.high ?? 0 },
        to: { index: 29, price: candles[29]?.low ?? 0 },
        label: "BOS",
        animation: "fade",
      },
    ],
    events: [
      {
        id: "rv-e1",
        index: 21,
        type: "narration",
        payload: "Change of character — first lower low against the uptrend.",
      },
      {
        id: "rv-e2",
        index: 29,
        type: "highlight",
        payload: "Break of structure confirms the new bearish bias.",
      },
    ],
    checkpoints: [
      {
        id: "rv-cp-1",
        index: 21,
        title: "Spot CHOCH",
        description: "Which swing break signals the character change?",
        expectedAction: "identify-structure",
      },
      {
        id: "rv-cp-2",
        index: 29,
        title: "Confirm BOS",
        description: "Wait for the decisive break before leaning short.",
        expectedAction: "wait",
      },
    ],
  };
}
