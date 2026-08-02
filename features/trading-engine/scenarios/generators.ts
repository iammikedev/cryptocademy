import { DEFAULT_INTERVAL_MS, SCENARIO_EPOCH_MS } from "../engine/constants";
import type { EngineCandle, CandleTag } from "../types/candle";
import { createSeededRandom } from "../utils/math";

export interface CandleStep {
  /** Relative open→close return for the bar. */
  returnPct: number;
  /** Wick extension above the body as fraction of price. */
  wickUp?: number;
  /** Wick extension below the body as fraction of price. */
  wickDown?: number;
  volume?: number;
  tags?: readonly CandleTag[];
}

/** Preserve CandleTag literal types in scenario step definitions. */
export function tags(...values: CandleTag[]): readonly CandleTag[] {
  return values;
}

/**
 * Build a deterministic candle series from explicit step instructions.
 */
export function buildCandlesFromSteps(
  steps: CandleStep[],
  options: {
    startPrice: number;
    seed: number;
    startTime?: number;
    intervalMs?: number;
  },
): EngineCandle[] {
  const random = createSeededRandom(options.seed);
  const interval = options.intervalMs ?? DEFAULT_INTERVAL_MS;
  const startTime = options.startTime ?? SCENARIO_EPOCH_MS;
  const candles: EngineCandle[] = [];
  let previousClose = options.startPrice;

  for (let i = 0; i < steps.length; i += 1) {
    const step = steps[i];
    if (!step) continue;

    const open = previousClose;
    const close = open * (1 + step.returnPct);
    const wickUp = (step.wickUp ?? 0.001 + random() * 0.002) * open;
    const wickDown = (step.wickDown ?? 0.001 + random() * 0.002) * open;
    const high = Math.max(open, close) + wickUp;
    const low = Math.min(open, close) - wickDown;
    const volume = step.volume ?? Math.round(200 + random() * 600);

    candles.push({
      time: startTime + i * interval,
      open,
      high,
      low,
      close,
      volume,
      tags: step.tags ? [...step.tags] : undefined,
    });
    previousClose = close;
  }

  return candles;
}

/** Helper: run of similar small moves for consolidation / trend legs. */
export function repeatSteps(template: CandleStep, count: number, jitter = 0.0005): CandleStep[] {
  return Array.from({ length: count }, (_, i) => ({
    ...template,
    returnPct: template.returnPct + (i % 2 === 0 ? jitter : -jitter) * 0.5,
  }));
}
