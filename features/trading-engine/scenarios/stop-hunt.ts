import type { Scenario } from "../types/scenario";
import { buildCandlesFromSteps, repeatSteps, tags } from "./generators";

/** Stop hunt — engineered spike through obvious highs then rejection. */
export function createStopHuntScenario(): Scenario {
  const steps = [
    ...repeatSteps({ returnPct: 0.0015, volume: 330 }, 14),
    { returnPct: 0.0005, volume: 280, tags: tags("swing-high", "equal-highs") },
    ...repeatSteps({ returnPct: -0.0008, volume: 300 }, 6),
    {
      returnPct: 0.0055,
      volume: 950,
      wickUp: 0.007,
      tags: tags("liquidity", "volume-spike"),
    },
    { returnPct: -0.004, volume: 800, tags: tags("choch") },
    ...repeatSteps({ returnPct: -0.002, volume: 420 }, 12),
  ];

  const candles = buildCandlesFromSteps(steps, { startPrice: 71_000, seed: 404 });
  const huntIndex = 21;

  return {
    meta: {
      id: "stop-hunt",
      title: "Stop Hunt",
      description: "An engineered raid on buy stops above equal highs before a sell-off.",
      archetype: "stop-hunt",
      symbol: "BTCUSDT",
      timeframe: "5m",
      difficulty: "intermediate",
      tags: ["liquidity", "stop-hunt", "CHOCH"],
      seed: 404,
    },
    candles,
    annotations: [
      {
        id: "sh-eq",
        kind: "horizontal-line",
        appearAt: 14,
        from: { index: 14, price: candles[14]?.high ?? 0 },
        label: "Equal highs",
        animation: "fade",
        style: { stroke: "var(--chart-resistance)", dash: [5, 4] },
      },
      {
        id: "sh-pulse",
        kind: "pulse",
        appearAt: huntIndex,
        from: { index: huntIndex, price: candles[huntIndex]?.high ?? 0 },
        label: "Hunt",
        animation: "pulse",
      },
      {
        id: "sh-choch",
        kind: "arrow",
        appearAt: huntIndex + 1,
        from: { index: huntIndex, price: candles[huntIndex]?.high ?? 0 },
        to: { index: huntIndex + 3, price: candles[huntIndex + 3]?.low ?? 0 },
        label: "CHOCH",
        animation: "fade",
      },
    ],
    events: [
      {
        id: "sh-e1",
        index: 14,
        type: "narration",
        payload: "Equal highs attract buy stops.",
      },
      {
        id: "sh-e2",
        index: huntIndex + 1,
        type: "highlight",
        payload: "Hunt complete — structure shifts bearish.",
      },
    ],
    checkpoints: [
      {
        id: "sh-cp-1",
        index: 14,
        title: "Anticipate the hunt",
        description: "Where would retail stops sit?",
        expectedAction: "mark-liquidity",
      },
      {
        id: "sh-cp-2",
        index: huntIndex + 1,
        title: "Recognize the trap",
        description: "Rejection after the raid signals the true intent.",
        expectedAction: "identify-structure",
      },
    ],
  };
}
