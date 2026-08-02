import type { Scenario } from "../types/scenario";
import { buildCandlesFromSteps, repeatSteps, tags } from "./generators";

export function createBreakoutScenario(): Scenario {
  const rangeMid = 0.0002;
  const steps = [
    ...repeatSteps({ returnPct: rangeMid, volume: 300 }, 8),
    ...repeatSteps({ returnPct: -rangeMid, volume: 280 }, 8),
    ...repeatSteps({ returnPct: rangeMid, volume: 310 }, 8),
    ...repeatSteps({ returnPct: -rangeMid * 0.8, volume: 290 }, 6),
    { returnPct: 0.006, volume: 920, wickUp: 0.002, tags: tags("bos", "volume-spike", "resistance") },
    ...repeatSteps({ returnPct: 0.0025, volume: 500 }, 12),
  ];

  const candles = buildCandlesFromSteps(steps, { startPrice: 58_500, seed: 202 });
  const rangeHigh = Math.max(...candles.slice(0, 30).map((c) => c.high));

  return {
    meta: {
      id: "breakout",
      title: "Breakout",
      description: "Compression range resolves with a high-volume upside break.",
      archetype: "breakout",
      symbol: "ETHUSDT",
      timeframe: "15m",
      difficulty: "intro",
      tags: ["range", "breakout", "volume"],
      seed: 202,
    },
    candles,
    annotations: [
      {
        id: "bo-res",
        kind: "horizontal-line",
        appearAt: 10,
        from: { index: 0, price: rangeHigh },
        label: "Range high",
        animation: "fade",
        style: { stroke: "var(--chart-resistance)", dash: [6, 4] },
      },
      {
        id: "bo-box",
        kind: "rectangle",
        appearAt: 5,
        disappearAt: 35,
        from: { index: 0, price: rangeHigh },
        to: { index: 29, price: Math.min(...candles.slice(0, 30).map((c) => c.low)) },
        label: "Consolidation",
        animation: "fade",
        style: { fill: "var(--chart-liquidity)", stroke: "var(--chart-grid)" },
      },
      {
        id: "bo-pulse",
        kind: "pulse",
        appearAt: 30,
        from: { index: 30, price: candles[30]?.close ?? rangeHigh },
        label: "Break",
        animation: "pulse",
      },
    ],
    events: [
      {
        id: "bo-n1",
        index: 5,
        type: "narration",
        payload: "Price is coiling under resistance — wait for acceptance.",
      },
      {
        id: "bo-n2",
        index: 30,
        type: "highlight",
        payload: "Volume expansion confirms the breakout.",
      },
    ],
    checkpoints: [
      {
        id: "bo-cp-1",
        index: 20,
        title: "Map the range",
        description: "Identify resistance before the expansion.",
        expectedAction: "mark-liquidity",
      },
      {
        id: "bo-cp-2",
        index: 30,
        title: "Validate breakout",
        description: "Look for volume + close beyond range high.",
        expectedAction: "observe",
      },
    ],
  };
}
