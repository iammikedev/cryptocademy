import type { Candle } from "@/features/chart/types/candle";

/**
 * Deterministic mulberry32 PRNG — keeps generated candle series reproducible
 * across server/client renders for the same seed (avoids hydration drift).
 */
function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;

  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface GenerateCandlesOptions {
  count?: number;
  startPrice?: number;
  startTime?: number;
  intervalMs?: number;
  volatility?: number;
  seed?: number;
}

export function generateCandles({
  count = 120,
  startPrice = 60_000,
  startTime = Date.now() - 120 * 60_000,
  intervalMs = 60_000,
  volatility = 0.004,
  seed = 42,
}: GenerateCandlesOptions = {}): Candle[] {
  const random = createSeededRandom(seed);
  const candles: Candle[] = [];
  let previousClose = startPrice;

  for (let i = 0; i < count; i += 1) {
    const time = startTime + i * intervalMs;
    const open = previousClose;
    const drift = (random() - 0.5) * 2 * volatility * open;
    const close = Math.max(open + drift, open * 0.5);
    const wickUp = random() * volatility * open * 0.8;
    const wickDown = random() * volatility * open * 0.8;
    const high = Math.max(open, close) + wickUp;
    const low = Math.min(open, close) - wickDown;
    const volume = Math.round(random() * 800 + 120);

    candles.push({ time, open, high, low, close, volume });
    previousClose = close;
  }

  return candles;
}
