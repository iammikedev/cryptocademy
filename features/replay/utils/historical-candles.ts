import type { Candle } from "@/features/chart/types/candle";
import { generateCandles } from "@/features/chart/utils/generate-candles";
import type { ReplayDataset } from "@/features/replay/types";

/** Fixed epoch so replay candle timestamps are identical on every render (no `Date.now()` drift). */
const REPLAY_BASE_TIME = Date.UTC(2023, 0, 1);
const REPLAY_INTERVAL_MS = 60 * 60 * 1000;

/**
 * Fixed-seed "historical" sessions. Seeds and candle counts never change, so every
 * trader who replays a dataset steps through the exact same series.
 */
const REPLAY_DATASETS: ReplayDataset[] = [
  { id: "btc-sustained-uptrend", title: "BTC — Sustained Uptrend", seed: 601, candleCount: 180 },
  { id: "btc-range-and-chop", title: "BTC — Range & Chop", seed: 602, candleCount: 180 },
  { id: "btc-liquidity-sweep", title: "BTC — Liquidity Sweep & Reversal", seed: 603, candleCount: 180 },
];

export function getReplayDatasets(): { id: string; title: string; seed: number; candleCount: number }[] {
  return REPLAY_DATASETS;
}

export function getReplayDataset(datasetId: string): ReplayDataset | undefined {
  return REPLAY_DATASETS.find((dataset) => dataset.id === datasetId);
}

/** Deterministic candle series for a dataset — same seed and base time in, same candles out. */
export function generateHistoricalCandles(dataset: ReplayDataset): Candle[] {
  return generateCandles({
    count: dataset.candleCount,
    seed: dataset.seed,
    startTime: REPLAY_BASE_TIME,
    intervalMs: REPLAY_INTERVAL_MS,
  });
}
