/**
 * Node script — generates public/mock-data/btcusdt-5k.json
 * Run: node scripts/generate-candlestick-mock.mjs
 *
 * Generator logic is duplicated here (pure JS) because TS imports
 * are not available in plain Node without a bundler/tsx.
 */

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUTPUT = join(ROOT, "public", "mock-data", "btcusdt-5k.json");

const DEFAULT_INTERVAL_MS = 60_000;
const SCENARIO_EPOCH_MS = Date.UTC(2024, 0, 1, 12, 0, 0);
const REGIME_SEGMENT_BARS = 650;

const REGIME_CYCLE = [
  "trend-up",
  "range",
  "breakout",
  "fake-breakout",
  "liquidity-sweep",
  "high-vol",
  "low-vol",
  "news-spike",
];

/** @param {number} seed */
function createSeededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** @param {number} value @param {number} min @param {number} max */
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/** @param {number} value @param {number} decimals */
function roundTo(value, decimals) {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

/**
 * @param {string} regime
 * @param {number} progress
 * @param {() => number} random
 */
function regimeParams(regime, progress, random) {
  switch (regime) {
    case "trend-up":
      return { drift: 0.00035 + progress * 0.0001, volatility: 0.0018, volumeBase: 420, volumeMultiplier: 1.1, wickFactor: 0.55 };
    case "range":
      return { drift: (random() - 0.5) * 0.00008, volatility: 0.0012, volumeBase: 280, volumeMultiplier: 0.85, wickFactor: 0.45 };
    case "breakout":
      return { drift: 0.00055 * (progress > 0.4 ? 1.4 : 0.3), volatility: 0.0025, volumeBase: 680, volumeMultiplier: 1.6, wickFactor: 0.7 };
    case "fake-breakout":
      return { drift: progress < 0.35 ? 0.0005 : -0.00065, volatility: 0.0028, volumeBase: 720, volumeMultiplier: 1.8, wickFactor: 0.85 };
    case "liquidity-sweep":
      return { drift: progress < 0.25 ? -0.0004 : progress < 0.45 ? 0.00075 : -0.0002, volatility: 0.0032, volumeBase: 850, volumeMultiplier: 2.1, wickFactor: 1.1 };
    case "high-vol":
      return { drift: (random() - 0.5) * 0.0005, volatility: 0.0045, volumeBase: 950, volumeMultiplier: 2.4, wickFactor: 1.2 };
    case "low-vol":
      return { drift: (random() - 0.5) * 0.00004, volatility: 0.0007, volumeBase: 180, volumeMultiplier: 0.55, wickFactor: 0.35 };
    case "news-spike":
      return {
        drift: progress < 0.08 ? (random() > 0.5 ? 0.003 : -0.0025) : (random() - 0.5) * 0.0003,
        volatility: progress < 0.12 ? 0.006 : 0.002,
        volumeBase: progress < 0.12 ? 2200 : 520,
        volumeMultiplier: progress < 0.12 ? 4.5 : 1.2,
        wickFactor: progress < 0.12 ? 1.5 : 0.65,
      };
    default:
      return { drift: 0, volatility: 0.001, volumeBase: 300, volumeMultiplier: 1, wickFactor: 0.5 };
  }
}

/**
 * @param {object} [options]
 * @param {number} [options.count]
 * @param {number} [options.seed]
 * @param {number} [options.startPrice]
 * @param {number} [options.intervalMs]
 * @param {number} [options.startTime]
 */
function generateBtcusdtCandles(options = {}) {
  const {
    count = 5200,
    seed = 67500,
    startPrice = 67500,
    intervalMs = DEFAULT_INTERVAL_MS,
    startTime = SCENARIO_EPOCH_MS,
  } = options;

  const random = createSeededRandom(seed);
  /** @type {Array<{ time: number; open: number; high: number; low: number; close: number; volume: number }>} */
  const candles = [];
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

    let high = roundTo(bodyHigh + wickUp, 2);
    let low = roundTo(bodyLow - wickDown, 2);
    high = Math.max(high, open, close);
    low = Math.min(low, open, close);

    const volNoise = 0.6 + random() * 0.8;
    const volume = Math.round(params.volumeBase * params.volumeMultiplier * volNoise);

    candles.push({ time, open: roundTo(open, 2), high, low, close, volume });
    previousClose = close;
  }

  return candles;
}

const candles = generateBtcusdtCandles();
const payload = {
  symbol: "BTCUSDT",
  interval: "1m",
  candles,
};

await mkdir(dirname(OUTPUT), { recursive: true });
await writeFile(OUTPUT, JSON.stringify(payload, null, 2), "utf8");

console.log(`Wrote ${candles.length} candles to ${OUTPUT}`);
