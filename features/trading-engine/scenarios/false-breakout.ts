import type { Scenario } from "../types/scenario";
import { buildCandlesFromSteps, repeatSteps, tags } from "./generators";

export function createFalseBreakoutScenario(): Scenario {
  const steps = [
    ...repeatSteps({ returnPct: 0.0009, volume: 280 }, 8),
    ...repeatSteps({ returnPct: -0.0009, volume: 270 }, 8),
    ...repeatSteps({ returnPct: 0.0008, volume: 290 }, 8),
    {
      returnPct: 0.0045,
      volume: 700,
      wickUp: 0.003,
      tags: tags("resistance", "volume-spike"),
    },
    { returnPct: -0.0035, volume: 820, tags: tags("liquidity", "mitigation") },
    ...repeatSteps({ returnPct: -0.0018, volume: 400 }, 10),
    { returnPct: -0.003, volume: 650, tags: tags("bos") },
    ...repeatSteps({ returnPct: -0.0015, volume: 380 }, 8),
  ];

  const candles = buildCandlesFromSteps(steps, { startPrice: 2_680, seed: 707 });
  const rangeHigh = Math.max(...candles.slice(0, 24).map((c) => c.high));
  const fakeIndex = 24;

  return {
    meta: {
      id: "false-breakout",
      title: "False Breakout",
      description: "Price spikes through resistance, fails acceptance, and reverses.",
      archetype: "false-breakout",
      symbol: "ETHUSDT",
      timeframe: "5m",
      difficulty: "advanced",
      tags: ["fakeout", "liquidity", "trap"],
      seed: 707,
    },
    candles,
    annotations: [
      {
        id: "fb-res",
        kind: "horizontal-line",
        appearAt: 8,
        from: { index: 0, price: rangeHigh },
        label: "Resistance",
        animation: "fade",
        style: { stroke: "var(--chart-resistance)", dash: [6, 3] },
      },
      {
        id: "fb-fake",
        kind: "glow",
        appearAt: fakeIndex,
        from: { index: fakeIndex, price: candles[fakeIndex]?.high ?? rangeHigh },
        to: { index: fakeIndex, price: rangeHigh },
        label: "Fakeout",
        animation: "glow",
        style: { fill: "var(--chart-risk)" },
      },
      {
        id: "fb-arrow",
        kind: "arrow",
        appearAt: fakeIndex + 1,
        from: { index: fakeIndex, price: candles[fakeIndex]?.high ?? 0 },
        to: { index: fakeIndex + 4, price: candles[fakeIndex + 4]?.low ?? 0 },
        label: "Failure",
        animation: "fade",
      },
    ],
    events: [
      {
        id: "fb-e1",
        index: fakeIndex,
        type: "narration",
        payload: "Break without acceptance is often a trap.",
      },
      {
        id: "fb-e2",
        index: fakeIndex + 5,
        type: "highlight",
        payload: "Failed breakout becomes fuel for the opposite move.",
      },
    ],
    checkpoints: [
      {
        id: "fb-cp-1",
        index: fakeIndex,
        title: "Question the break",
        description: "Is there follow-through, or just a wick?",
        expectedAction: "wait",
      },
      {
        id: "fb-cp-2",
        index: fakeIndex + 5,
        title: "Trade the failure",
        description: "Acceptance back inside the range confirms the fakeout.",
        expectedAction: "identify-structure",
      },
    ],
  };
}
