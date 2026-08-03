import { generateBtcusdtCandles } from "../data/generate-btcusdt";
import type { Candle } from "../types/market";
import type { SimulationConfig, SimulationScenarioKind } from "../types/lesson";

export interface SimulationResult {
  candles: Candle[];
  kind: SimulationScenarioKind;
  meta: {
    seed: number;
    candleCount: number;
    startPrice: number;
  };
}

/** Seed offset per simulation kind for deterministic variety. */
const KIND_SEED_OFFSET: Record<SimulationScenarioKind, number> = {
  trend: 0,
  range: 1000,
  crash: 2000,
  pump: 3000,
  whipsaw: 4000,
  "liquidity-grab": 5000,
};

/** Candle count multiplier hints per kind. */
const KIND_COUNT_FACTOR: Record<SimulationScenarioKind, number> = {
  trend: 1,
  range: 1,
  crash: 0.8,
  pump: 0.9,
  whipsaw: 1.1,
  "liquidity-grab": 1,
};

/**
 * Generates seeded candle data for educational simulation scenarios.
 */
export function createSimulation(config: SimulationConfig): SimulationResult {
  const seedOffset = KIND_SEED_OFFSET[config.kind];
  const countFactor = KIND_COUNT_FACTOR[config.kind];
  const effectiveSeed = config.seed + seedOffset;
  const effectiveCount = Math.max(
    Math.round(config.candleCount * countFactor),
    100,
  );

  const candles = generateBtcusdtCandles({
    count: effectiveCount,
    seed: effectiveSeed,
    startPrice: config.startPrice,
  });

  return {
    candles,
    kind: config.kind,
    meta: {
      seed: effectiveSeed,
      candleCount: effectiveCount,
      startPrice: config.startPrice,
    },
  };
}
