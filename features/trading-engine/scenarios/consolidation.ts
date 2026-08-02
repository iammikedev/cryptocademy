import type { Scenario } from "../types/scenario";
import { buildCandlesFromSteps, repeatSteps, tags } from "./generators";

export function createConsolidationScenario(): Scenario {
  const steps = [
    ...repeatSteps({ returnPct: 0.0008, volume: 260 }, 6),
    ...repeatSteps({ returnPct: -0.0008, volume: 250 }, 6),
    ...repeatSteps({ returnPct: 0.0007, volume: 240 }, 6),
    ...repeatSteps({ returnPct: -0.0007, volume: 255 }, 6),
    ...repeatSteps({ returnPct: 0.0006, volume: 230 }, 6),
    ...repeatSteps({ returnPct: -0.0006, volume: 245 }, 6),
    ...repeatSteps({ returnPct: 0.0005, volume: 220 }, 8),
  ];

  const candles = buildCandlesFromSteps(steps, { startPrice: 98.5, seed: 606 });
  const highs = candles.map((c) => c.high);
  const lows = candles.map((c) => c.low);
  const resistance = Math.max(...highs);
  const support = Math.min(...lows);

  return {
    meta: {
      id: "consolidation",
      title: "Consolidation",
      description: "Overlapping swings — no clear HH/HL or LH/LL progression.",
      archetype: "consolidation",
      symbol: "SOLUSDT",
      timeframe: "15m",
      difficulty: "intro",
      tags: ["range", "balance", "patience"],
      seed: 606,
    },
    candles,
    annotations: [
      {
        id: "cs-res",
        kind: "horizontal-line",
        appearAt: 8,
        from: { index: 0, price: resistance },
        label: "Resistance",
        animation: "fade",
        style: { stroke: "var(--chart-resistance)", dash: [4, 4] },
      },
      {
        id: "cs-sup",
        kind: "horizontal-line",
        appearAt: 8,
        from: { index: 0, price: support },
        label: "Support",
        animation: "fade",
        style: { stroke: "var(--chart-support)", dash: [4, 4] },
      },
      {
        id: "cs-box",
        kind: "rectangle",
        appearAt: 4,
        from: { index: 0, price: resistance },
        to: { index: candles.length - 1, price: support },
        animation: "fade",
        style: { fill: "rgba(148,163,184,0.08)", stroke: "var(--chart-grid)" },
      },
    ],
    events: [
      {
        id: "cs-e1",
        index: 10,
        type: "narration",
        payload: "Balance — wait for expansion rather than forcing a trade.",
      },
    ],
    checkpoints: [
      {
        id: "cs-cp-1",
        index: 20,
        title: "Recognize the range",
        description: "Overlapping swings = no directional edge yet.",
        expectedAction: "observe",
      },
    ],
  };
}
