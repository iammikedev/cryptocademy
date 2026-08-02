/**
 * Deterministic synthetic OHLC generators for structure education.
 * No live APIs — all price data is simulated.
 */

import { DEFAULT_INTERVAL_MS, SCENARIO_EPOCH_MS } from "@/features/trading-engine/engine/constants";
import { createSeededRandom } from "@/features/trading-engine/utils/math";
import type { EngineCandle } from "@/features/trading-engine";

import type {
  GeneratedMarket,
  LiquidityZone,
  MarketBias,
  OhlcBar,
  StructureMarker,
} from "../types/market";

export interface GeneratorOptions {
  seed: number;
  startPrice: number;
  symbol?: string;
  timeframe?: string;
  startTime?: number;
  intervalMs?: number;
}

interface PathPoint {
  /** Target close relative to previous close as % move. */
  returnPct: number;
  wickUp?: number;
  wickDown?: number;
  volume?: number;
}

function buildFromPath(path: PathPoint[], options: GeneratorOptions): OhlcBar[] {
  const random = createSeededRandom(options.seed);
  const interval = options.intervalMs ?? DEFAULT_INTERVAL_MS;
  const startTime = options.startTime ?? SCENARIO_EPOCH_MS;
  const candles: OhlcBar[] = [];
  let previousClose = options.startPrice;

  for (let i = 0; i < path.length; i += 1) {
    const step = path[i];
    if (!step) continue;
    const open = previousClose;
    const close = open * (1 + step.returnPct);
    const bodyTop = Math.max(open, close);
    const bodyBot = Math.min(open, close);
    const wickUp = (step.wickUp ?? 0.0008 + random() * 0.0015) * open;
    const wickDown = (step.wickDown ?? 0.0008 + random() * 0.0015) * open;
    candles.push({
      time: startTime + i * interval,
      open,
      high: bodyTop + wickUp,
      low: bodyBot - wickDown,
      close,
      volume: step.volume ?? Math.round(220 + random() * 580),
    });
    previousClose = close;
  }
  return candles;
}

function toEngineCandles(bars: OhlcBar[]): EngineCandle[] {
  return bars.map((bar) => ({ ...bar }));
}

function pushLeg(
  path: PathPoint[],
  bars: number,
  avgReturn: number,
  volume = 400,
  jitter = 0.0004,
): void {
  for (let i = 0; i < bars; i += 1) {
    const sign = i % 2 === 0 ? 1 : -0.35;
    path.push({
      returnPct: avgReturn + sign * jitter * (i % 3 === 0 ? 1.4 : 1),
      volume: volume + (i % 4) * 40,
    });
  }
}

/** Explicit swing-driven bullish HH pattern. */
export function generateHigherHighMarket(options: GeneratorOptions): GeneratedMarket {
  const path: PathPoint[] = [];
  // Climb to first swing high
  pushLeg(path, 8, 0.0032, 420);
  // Mild pullback
  pushLeg(path, 5, -0.0018, 310);
  // Strong push to HH
  pushLeg(path, 10, 0.0038, 520);

  const candles = buildFromPath(path, options);
  const firstHighIdx = 7;
  const hhIdx = candles.length - 2;

  const markers: StructureMarker[] = [
    {
      id: "prev-high",
      index: firstHighIdx,
      price: candles[firstHighIdx]?.high ?? options.startPrice,
      label: "HH",
      level: candles[firstHighIdx]?.high,
    },
    {
      id: "hh",
      index: hhIdx,
      price: candles[hhIdx]?.high ?? options.startPrice,
      label: "HH",
      level: candles[firstHighIdx]?.high,
    },
  ];

  // First marker is previous high for teaching — relabel for clarity in annotations
  markers[0] = {
    ...markers[0]!,
    id: "prev-high",
    label: "HH",
  };

  return {
    symbol: options.symbol ?? "BTCUSDT",
    timeframe: options.timeframe ?? "5m",
    candles,
    markers: [
      {
        id: "prev-high",
        index: firstHighIdx,
        price: candles[firstHighIdx]?.high ?? 0,
        label: "HH",
      },
      {
        id: "current-hh",
        index: hhIdx,
        price: candles[hhIdx]?.high ?? 0,
        label: "HH",
        level: candles[firstHighIdx]?.high,
      },
    ],
    zones: [],
    bias: "bullish",
    seed: options.seed,
  };
}

export function generateHigherLowMarket(options: GeneratorOptions): GeneratedMarket {
  const path: PathPoint[] = [];
  pushLeg(path, 7, 0.003, 400);
  pushLeg(path, 6, -0.0024, 340);
  // HL holds above prior low
  pushLeg(path, 4, -0.0006, 280);
  pushLeg(path, 8, 0.0035, 500);

  const candles = buildFromPath(path, options);
  const firstLowIdx = 12;
  const hlIdx = 16;

  return {
    symbol: options.symbol ?? "ETHUSDT",
    timeframe: options.timeframe ?? "5m",
    candles,
    markers: [
      {
        id: "prev-low",
        index: firstLowIdx,
        price: candles[firstLowIdx]?.low ?? 0,
        label: "HL",
      },
      {
        id: "hl",
        index: hlIdx,
        price: candles[hlIdx]?.low ?? 0,
        label: "HL",
        level: candles[firstLowIdx]?.low,
      },
    ],
    zones: [
      {
        id: "support-zone",
        startIndex: hlIdx - 1,
        endIndex: hlIdx + 2,
        high: (candles[hlIdx]?.low ?? 0) * 1.002,
        low: (candles[hlIdx]?.low ?? 0) * 0.998,
        kind: "support",
      },
    ],
    bias: "bullish",
    seed: options.seed,
  };
}

export function generateLowerHighMarket(options: GeneratorOptions): GeneratedMarket {
  const path: PathPoint[] = [];
  pushLeg(path, 6, -0.003, 420);
  pushLeg(path, 5, 0.0022, 360);
  pushLeg(path, 8, -0.0034, 510);

  const candles = buildFromPath(path, options);
  const firstHighIdx = 5;
  const lhIdx = 10;

  return {
    symbol: options.symbol ?? "SOLUSDT",
    timeframe: options.timeframe ?? "5m",
    candles,
    markers: [
      {
        id: "prev-high",
        index: firstHighIdx,
        price: candles[firstHighIdx]?.high ?? 0,
        label: "LH",
      },
      {
        id: "lh",
        index: lhIdx,
        price: candles[lhIdx]?.high ?? 0,
        label: "LH",
        level: candles[firstHighIdx]?.high,
      },
    ],
    zones: [],
    bias: "bearish",
    seed: options.seed,
  };
}

export function generateLowerLowMarket(options: GeneratorOptions): GeneratedMarket {
  const path: PathPoint[] = [];
  pushLeg(path, 5, -0.0028, 400);
  pushLeg(path, 4, 0.0016, 320);
  pushLeg(path, 10, -0.0038, 560);

  const candles = buildFromPath(path, options);
  const firstLowIdx = 4;
  const llIdx = candles.length - 3;

  return {
    symbol: options.symbol ?? "BTCUSDT",
    timeframe: options.timeframe ?? "5m",
    candles,
    markers: [
      {
        id: "prev-low",
        index: firstLowIdx,
        price: candles[firstLowIdx]?.low ?? 0,
        label: "LL",
      },
      {
        id: "ll",
        index: llIdx,
        price: candles[llIdx]?.low ?? 0,
        label: "LL",
        level: candles[firstLowIdx]?.low,
      },
    ],
    zones: [],
    bias: "bearish",
    seed: options.seed,
  };
}

/** Full bullish then bearish trend formation. */
export function generateTrendFormationMarket(options: GeneratorOptions): GeneratedMarket {
  const path: PathPoint[] = [];
  // Bullish: HH HL HH HL
  pushLeg(path, 6, 0.003, 400);
  pushLeg(path, 4, -0.0018, 300);
  pushLeg(path, 6, 0.0032, 480);
  pushLeg(path, 4, -0.0016, 310);
  pushLeg(path, 5, 0.0028, 450);
  // Flip to bearish: LH LL LH LL
  pushLeg(path, 5, -0.0032, 500);
  pushLeg(path, 4, 0.0014, 340);
  pushLeg(path, 6, -0.0036, 540);
  pushLeg(path, 4, 0.0012, 330);
  pushLeg(path, 5, -0.003, 520);

  const candles = buildFromPath(path, options);
  const markers: StructureMarker[] = [
    { id: "hh1", index: 5, price: candles[5]?.high ?? 0, label: "HH" },
    { id: "hl1", index: 9, price: candles[9]?.low ?? 0, label: "HL" },
    { id: "hh2", index: 15, price: candles[15]?.high ?? 0, label: "HH" },
    { id: "hl2", index: 19, price: candles[19]?.low ?? 0, label: "HL" },
    { id: "lh1", index: 29, price: candles[29]?.high ?? 0, label: "LH" },
    { id: "ll1", index: 33, price: candles[33]?.low ?? 0, label: "LL" },
    { id: "lh2", index: 39, price: candles[39]?.high ?? 0, label: "LH" },
    { id: "ll2", index: 43, price: candles[43]?.low ?? 0, label: "LL" },
  ];

  return {
    symbol: options.symbol ?? "BTCUSDT",
    timeframe: options.timeframe ?? "15m",
    candles,
    markers,
    zones: [],
    bias: "bearish",
    seed: options.seed,
  };
}

export function generateBullishTrendMarket(options: GeneratorOptions): GeneratedMarket {
  const path: PathPoint[] = [];
  pushLeg(path, 8, 0.0028, 400);
  pushLeg(path, 5, -0.0015, 300);
  pushLeg(path, 7, 0.003, 480);
  pushLeg(path, 4, -0.0014, 290);
  pushLeg(path, 6, 0.0026, 450);

  const candles = buildFromPath(path, options);
  return {
    symbol: options.symbol ?? "BTCUSDT",
    timeframe: options.timeframe ?? "5m",
    candles,
    markers: [
      { id: "hh1", index: 7, price: candles[7]?.high ?? 0, label: "HH" },
      { id: "hl1", index: 12, price: candles[12]?.low ?? 0, label: "HL" },
      { id: "hh2", index: 19, price: candles[19]?.high ?? 0, label: "HH" },
      { id: "hl2", index: 23, price: candles[23]?.low ?? 0, label: "HL" },
    ],
    zones: [],
    bias: "bullish",
    seed: options.seed,
  };
}

export function generateBearishTrendMarket(options: GeneratorOptions): GeneratedMarket {
  const path: PathPoint[] = [];
  pushLeg(path, 8, -0.0028, 400);
  pushLeg(path, 5, 0.0015, 300);
  pushLeg(path, 7, -0.003, 480);
  pushLeg(path, 4, 0.0014, 290);
  pushLeg(path, 6, -0.0026, 450);

  const candles = buildFromPath(path, options);
  return {
    symbol: options.symbol ?? "ETHUSDT",
    timeframe: options.timeframe ?? "5m",
    candles,
    markers: [
      { id: "lh1", index: 7, price: candles[7]?.high ?? 0, label: "LH" },
      { id: "ll1", index: 12, price: candles[12]?.low ?? 0, label: "LL" },
      { id: "lh2", index: 19, price: candles[19]?.high ?? 0, label: "LH" },
      { id: "ll2", index: 23, price: candles[23]?.low ?? 0, label: "LL" },
    ],
    zones: [],
    bias: "bearish",
    seed: options.seed,
  };
}

export function generateRangeMarket(options: GeneratorOptions): GeneratedMarket {
  const path: PathPoint[] = [];
  const random = createSeededRandom(options.seed + 7);
  for (let i = 0; i < 36; i += 1) {
    const phase = Math.sin(i / 4.2);
    path.push({
      returnPct: phase * 0.0018 + (random() - 0.5) * 0.0006,
      volume: 260 + Math.round(random() * 200),
      wickUp: 0.0012,
      wickDown: 0.0012,
    });
  }

  const candles = buildFromPath(path, options);
  const highs = candles.map((c) => c.high);
  const lows = candles.map((c) => c.low);
  const eqHigh = Math.max(...highs.slice(4, 28));
  const eqLow = Math.min(...lows.slice(4, 28));

  const zones: LiquidityZone[] = [
    {
      id: "eq-highs",
      startIndex: 6,
      endIndex: 30,
      high: eqHigh,
      low: eqHigh * 0.9992,
      kind: "equal-highs",
    },
    {
      id: "eq-lows",
      startIndex: 6,
      endIndex: 30,
      high: eqLow * 1.0008,
      low: eqLow,
      kind: "equal-lows",
    },
  ];

  return {
    symbol: options.symbol ?? "BTCUSDT",
    timeframe: options.timeframe ?? "5m",
    candles,
    markers: [],
    zones,
    bias: "range",
    seed: options.seed,
  };
}

export function generateBosMarket(options: GeneratorOptions): GeneratedMarket {
  const path: PathPoint[] = [];
  pushLeg(path, 7, 0.0028, 400);
  pushLeg(path, 5, -0.0016, 300);
  pushLeg(path, 6, 0.0026, 450);
  // Break of previous HH
  pushLeg(path, 3, 0.0045, 780);
  pushLeg(path, 5, 0.0022, 500);

  const candles = buildFromPath(path, options);
  const prevHhIdx = 12;
  const bosIdx = 18;

  return {
    symbol: options.symbol ?? "BTCUSDT",
    timeframe: options.timeframe ?? "5m",
    candles,
    markers: [
      { id: "hh", index: prevHhIdx, price: candles[prevHhIdx]?.high ?? 0, label: "HH" },
      { id: "hl", index: 6, price: candles[6]?.low ?? 0, label: "HL" },
      {
        id: "bos",
        index: bosIdx,
        price: candles[bosIdx]?.close ?? 0,
        label: "BOS",
        level: candles[prevHhIdx]?.high,
      },
    ],
    zones: [],
    bias: "bullish",
    seed: options.seed,
  };
}

export function generateChochMarket(options: GeneratorOptions): GeneratedMarket {
  const path: PathPoint[] = [];
  // Bullish structure
  pushLeg(path, 6, 0.003, 400);
  pushLeg(path, 4, -0.0016, 300);
  pushLeg(path, 5, 0.0028, 450);
  pushLeg(path, 4, -0.0014, 290);
  // CHOCH — break below last HL
  pushLeg(path, 6, -0.0042, 720);
  pushLeg(path, 4, -0.002, 500);

  const candles = buildFromPath(path, options);
  const hlIdx = 14;
  const chochIdx = 20;

  return {
    symbol: options.symbol ?? "ETHUSDT",
    timeframe: options.timeframe ?? "5m",
    candles,
    markers: [
      { id: "hh1", index: 5, price: candles[5]?.high ?? 0, label: "HH" },
      { id: "hl1", index: 9, price: candles[9]?.low ?? 0, label: "HL" },
      { id: "hh2", index: 14, price: candles[14]?.high ?? 0, label: "HH" },
      { id: "hl2", index: hlIdx, price: candles[hlIdx]?.low ?? 0, label: "HL" },
      {
        id: "choch",
        index: chochIdx,
        price: candles[chochIdx]?.close ?? 0,
        label: "CHOCH",
        level: candles[hlIdx]?.low,
      },
      { id: "ll", index: candles.length - 3, price: candles[candles.length - 3]?.low ?? 0, label: "LL" },
    ],
    zones: [],
    bias: "bearish",
    seed: options.seed,
  };
}

/** Random-ish practice market with known click targets. */
export function generateClickPracticeMarket(
  options: GeneratorOptions,
  bias: MarketBias = "bullish",
): GeneratedMarket {
  if (bias === "bearish") return generateBearishTrendMarket(options);
  if (bias === "range") return generateRangeMarket(options);
  return generateBullishTrendMarket({ ...options, seed: options.seed + 11 });
}

/** Long replay series (~300 bars) with mixed structure. */
export function generateReplayMarket(options: GeneratorOptions, count = 300): GeneratedMarket {
  const path: PathPoint[] = [];
  const random = createSeededRandom(options.seed);
  let phase: "up" | "down" | "range" = "up";
  let phaseLeft = 40;

  for (let i = 0; i < count; i += 1) {
    if (phaseLeft <= 0) {
      const roll = random();
      phase = roll < 0.4 ? "up" : roll < 0.8 ? "down" : "range";
      phaseLeft = 25 + Math.floor(random() * 45);
    }
    phaseLeft -= 1;
    const base =
      phase === "up" ? 0.0018 : phase === "down" ? -0.0018 : (random() - 0.5) * 0.0012;
    path.push({
      returnPct: base + (random() - 0.5) * 0.0008,
      volume: 200 + Math.round(random() * 700),
    });
  }

  const candles = buildFromPath(path, options);
  return {
    symbol: options.symbol ?? "BTCUSDT",
    timeframe: options.timeframe ?? "1m",
    candles,
    markers: [],
    zones: [],
    bias: "range",
    seed: options.seed,
  };
}

export function generateAssetExample(
  asset: "BTC" | "ETH" | "SOL",
  options: Omit<GeneratorOptions, "startPrice" | "symbol"> & { variant?: number },
): GeneratedMarket {
  const starts = { BTC: 64_200, ETH: 3_420, SOL: 148.5 } as const;
  const symbols = { BTC: "BTCUSDT", ETH: "ETHUSDT", SOL: "SOLUSDT" } as const;
  const variant = options.variant ?? 0;
  const seed = options.seed + variant * 97;

  if (variant % 3 === 0) {
    return generateBosMarket({
      ...options,
      seed,
      startPrice: starts[asset],
      symbol: symbols[asset],
    });
  }
  if (variant % 3 === 1) {
    return generateChochMarket({
      ...options,
      seed,
      startPrice: starts[asset],
      symbol: symbols[asset],
    });
  }
  return generateBullishTrendMarket({
    ...options,
    seed,
    startPrice: starts[asset],
    symbol: symbols[asset],
  });
}

export { toEngineCandles, buildFromPath };
