/**
 * Deterministic BTCUSDT-like candle generator with cycling market regimes.
 */

import type { Candle } from "../types/market";
import { DEFAULT_INTERVAL_MS, SCENARIO_EPOCH_MS } from "../utils/constants";
import { clamp, createSeededRandom, roundTo } from "../utils/math";

/** Market regime identifiers cycled during generation. */
type MarketRegime =
  | "trend-up"
  | "range"
  | "breakout"
  | "fake-breakout"
  | "liquidity-sweep"
  | "high-vol"
  | "low-vol"
  | "news-spike";

const REGIME_CYCLE: readonly MarketRegime[] = [
  "trend-up",
  "range",
  "breakout",
  "fake-breakout",
  "liquidity-sweep",
  "high-vol",
  "low-vol",
  "news-spike",
] as const;

/** Bars per regime segment before cycling. */
const REGIME_SEGMENT_BARS = 650;

export interface GenerateBtcusdtOptions {
  count?: number;
  seed?: number;
  startPrice?: number;
  intervalMs?: number;
  startTime?: number;
}

interface RegimeParams {
  drift: number;
  volatility: number;
  volumeBase: number;
  volumeMultiplier: number;
  wickFactor: number;
}

/**
 * Map regime to price/volume behavior parameters.
 */
function regimeParams(regime: MarketRegime, progress: number, random: () => number): RegimeParams {
  switch (regime) {
    case "trend-up":
      return {
        drift: 0.00035 + progress * 0.0001,
        volatility: 0.0018,
        volumeBase: 420,
        volumeMultiplier: 1.1,
        wickFactor: 0.55,
      };
    case "range":
      return {
        drift: (random() - 0.5) * 0.00008,
        volatility: 0.0012,
        volumeBase: 280,
        volumeMultiplier: 0.85,
        wickFactor: 0.45,
      };
    case "breakout":
      return {
        drift: 0.00055 * (progress > 0.4 ? 1.4 : 0.3),
        volatility: 0.0025,
        volumeBase: 680,
        volumeMultiplier: 1.6,
        wickFactor: 0.7,
      };
    case "fake-breakout":
      return {
        drift: progress < 0.35 ? 0.0005 : -0.00065,
        volatility: 0.0028,
        volumeBase: 720,
        volumeMultiplier: 1.8,
        wickFactor: 0.85,
      };
    case "liquidity-sweep":
      return {
        drift: progress < 0.25 ? -0.0004 : progress < 0.45 ? 0.00075 : -0.0002,
        volatility: 0.0032,
        volumeBase: 850,
        volumeMultiplier: 2.1,
        wickFactor: 1.1,
      };
    case "high-vol":
      return {
        drift: (random() - 0.5) * 0.0005,
        volatility: 0.0045,
        volumeBase: 950,
        volumeMultiplier: 2.4,
        wickFactor: 1.2,
      };
    case "low-vol":
      return {
        drift: (random() - 0.5) * 0.00004,
        volatility: 0.0007,
        volumeBase: 180,
        volumeMultiplier: 0.55,
        wickFactor: 0.35,
      };
    case "news-spike":
      return {
        drift: progress < 0.08 ? (random() > 0.5 ? 0.003 : -0.0025) : (random() - 0.5) * 0.0003,
        volatility: progress < 0.12 ? 0.006 : 0.002,
        volumeBase: progress < 0.12 ? 2200 : 520,
        volumeMultiplier: progress < 0.12 ? 4.5 : 1.2,
        wickFactor: progress < 0.12 ? 1.5 : 0.65,
      };
    default: {
      const _exhaustive: never = regime;
      return _exhaustive;
    }
  }
}

/**
 * Generate a deterministic BTCUSDT-like OHLCV series with realistic regimes.
 */
export function generateBtcusdtCandles(options: GenerateBtcusdtOptions = {}): Candle[] {
  const {
    count = 5200,
    seed = 67500,
    startPrice = 67_500,
    intervalMs = DEFAULT_INTERVAL_MS,
    startTime = SCENARIO_EPOCH_MS,
  } = options;

  const random = createSeededRandom(seed);
  const candles: Candle[] = [];
  let previousClose = startPrice;

  for (let i = 0; i < count; i += 1) {
    const regimeIndex = Math.floor(i / REGIME_SEGMENT_BARS) % REGIME_CYCLE.length;
    const regime = REGIME_CYCLE[regimeIndex] ?? "range";
    const segmentProgress = (i % REGIME_SEGMENT_BARS) / REGIME_SEGMENT_BARS;
    const params = regimeParams(regime, segmentProgress, random);

    const time = startTime + i * intervalMs;
    const open = previousClose;

    const noise = (random() - 0.5) * 2;
    const closeDelta = open * (params.drift + noise * params.volatility);
    const close = clamp(roundTo(open + closeDelta, 2), open * 0.85, open * 1.15);

    const bodyHigh = Math.max(open, close);
    const bodyLow = Math.min(open, close);
    const wickUp = random() * params.volatility * open * params.wickFactor;
    const wickDown = random() * params.volatility * open * params.wickFactor;
    const high = roundTo(bodyHigh + wickUp, 2);
    const low = roundTo(bodyLow - wickDown, 2);

    const volNoise = 0.6 + random() * 0.8;
    const volume = Math.round(params.volumeBase * params.volumeMultiplier * volNoise);

    const candle: Candle = {
      time,
      open: roundTo(open, 2),
      high: Math.max(high, bodyHigh),
      low: Math.min(low, bodyLow),
      close,
      volume,
    };

    // Enforce OHLC invariants
    candle.high = Math.max(candle.high, candle.open, candle.close);
    candle.low = Math.min(candle.low, candle.open, candle.close);

    candles.push(candle);
    previousClose = close;
  }

  return candles;
}
