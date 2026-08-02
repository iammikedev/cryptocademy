import type { AnatomyPhase, SwingPoint, TrendBias, TrendCandle } from "../types";
import { createRng } from "./rng";

function candle(open: number, high: number, low: number, close: number, volume = 100): TrendCandle {
  return {
    open,
    high: Math.max(high, open, close),
    low: Math.min(low, open, close),
    close,
    volume,
  };
}

/** Classic bullish HH/HL staircase. */
export function generateBullishTrend(): TrendCandle[] {
  return [
    candle(100, 101.4, 99.2, 100.8, 80),
    candle(100.8, 103.2, 100.4, 102.6, 90),
    candle(102.6, 103.6, 101.2, 101.8, 85), // HL
    candle(101.8, 105.4, 101.6, 104.8, 110), // HH
    candle(104.8, 105.8, 103.4, 104, 95), // HL
    candle(104, 108.2, 103.8, 107.6, 120), // HH
    candle(107.6, 108.4, 105.8, 106.4, 100), // HL
    candle(106.4, 110.6, 106.2, 109.8, 130), // HH
    candle(109.8, 110.4, 108.2, 108.8, 105),
    candle(108.8, 112.2, 108.6, 111.6, 140),
  ];
}

/** Classic bearish LH/LL staircase. */
export function generateBearishTrend(): TrendCandle[] {
  return [
    candle(112, 113.2, 110.8, 111.4, 80),
    candle(111.4, 111.8, 108.2, 108.8, 90),
    candle(108.8, 110.4, 108.4, 109.6, 85), // LH
    candle(109.6, 109.8, 106.2, 106.8, 110), // LL
    candle(106.8, 108.2, 106.4, 107.4, 95), // LH
    candle(107.4, 107.6, 103.8, 104.4, 120), // LL
    candle(104.4, 105.8, 104.2, 105.2, 100), // LH
    candle(105.2, 105.4, 101.6, 102.2, 130), // LL
    candle(102.2, 103.4, 101.8, 102.8, 105),
    candle(102.8, 103, 99.4, 100, 140),
  ];
}

/** Sideways range with clear support / resistance. */
export function generateRangeMarket(): TrendCandle[] {
  return [
    candle(100, 103.2, 99.6, 102.4, 80),
    candle(102.4, 103.4, 100.2, 100.8, 85),
    candle(100.8, 102.6, 99.8, 102, 90),
    candle(102, 103.5, 101.2, 101.6, 88),
    candle(101.6, 102.8, 99.7, 100.4, 92),
    candle(100.4, 103.3, 100.1, 102.8, 95),
    candle(102.8, 103.4, 100.6, 101.2, 90),
    candle(101.2, 102.4, 99.8, 100.2, 88),
    candle(100.2, 103.1, 100, 102.6, 94),
    candle(102.6, 103.2, 100.4, 101, 90),
    candle(101, 102.2, 99.9, 100.6, 86),
    candle(100.6, 103, 100.2, 102.2, 92),
  ];
}

/** Impulse → pullback → continuation narrative. */
export function generateAnatomySeries(phase: AnatomyPhase): TrendCandle[] {
  const base = [
    candle(100, 101.2, 99.4, 100.6, 70),
    candle(100.6, 103.8, 100.4, 103.2, 120), // impulse
    candle(103.2, 104.2, 102.4, 102.8, 90),
    candle(102.8, 103.4, 101.2, 101.6, 85), // pullback
    candle(101.6, 104.8, 101.4, 104.2, 110), // continuation
    candle(104.2, 107.6, 104, 107, 140), // expansion
    candle(107, 107.8, 105.8, 106.4, 95),
    candle(106.4, 107.2, 105.4, 105.8, 90), // consolidation
    candle(105.8, 106.6, 105.2, 106, 88),
    candle(106, 106.8, 105.6, 106.2, 86),
  ];

  switch (phase) {
    case "impulse":
      return base.slice(0, 3);
    case "pullback":
      return base.slice(0, 5);
    case "continuation":
      return base.slice(0, 6);
    case "expansion":
      return base.slice(0, 7);
    case "consolidation":
    default:
      return base;
  }
}

export function bullishSwings(): SwingPoint[] {
  return [
    { id: "hl1", index: 2, price: 101.2, kind: "low", label: "HL" },
    { id: "hh1", index: 3, price: 105.4, kind: "high", label: "HH" },
    { id: "hl2", index: 4, price: 103.4, kind: "low", label: "HL" },
    { id: "hh2", index: 5, price: 108.2, kind: "high", label: "HH" },
    { id: "hl3", index: 6, price: 105.8, kind: "low", label: "HL" },
    { id: "hh3", index: 7, price: 110.6, kind: "high", label: "HH" },
  ];
}

export function bearishSwings(): SwingPoint[] {
  return [
    { id: "lh1", index: 2, price: 110.4, kind: "high", label: "LH" },
    { id: "ll1", index: 3, price: 106.2, kind: "low", label: "LL" },
    { id: "lh2", index: 4, price: 108.2, kind: "high", label: "LH" },
    { id: "ll2", index: 5, price: 103.8, kind: "low", label: "LL" },
    { id: "lh3", index: 6, price: 105.8, kind: "high", label: "LH" },
    { id: "ll3", index: 7, price: 101.6, kind: "low", label: "LL" },
  ];
}

/** Trend weakening into LH then break. */
export function generateReversalSeries(): TrendCandle[] {
  return [
    candle(100, 102.4, 99.6, 102, 80),
    candle(102, 104.8, 101.6, 104.2, 95),
    candle(104.2, 105.2, 103, 103.6, 90), // HL
    candle(103.6, 107.4, 103.4, 106.8, 110), // HH
    candle(106.8, 107.2, 104.8, 105.4, 95),
    candle(105.4, 106.6, 105, 105.8, 90), // LH — fails HH
    candle(105.8, 106.2, 102.4, 102.8, 130), // break HL
    candle(102.8, 103.4, 100.6, 101.2, 140),
    candle(101.2, 101.8, 99.2, 99.8, 135),
    candle(99.8, 100.4, 97.6, 98.2, 145),
  ];
}

/** Fake breakdown: sweep lows then recover. */
export function generateFakeReversalSeries(): TrendCandle[] {
  return [
    candle(100, 102.2, 99.4, 101.6, 80),
    candle(101.6, 103.8, 101.2, 103.2, 90),
    candle(103.2, 104, 101.8, 102.4, 85),
    candle(102.4, 105.2, 102.2, 104.6, 100),
    candle(104.6, 105.4, 103.4, 103.8, 90),
    candle(103.8, 104.6, 102.8, 103.2, 88),
    candle(103.2, 103.6, 100.4, 100.8, 150), // fake break / sweep
    candle(100.8, 101.2, 99.6, 100.2, 160),
    candle(100.2, 104.4, 100, 103.8, 180), // recovery
    candle(103.8, 106.2, 103.4, 105.6, 140),
  ];
}

/** Smooth series for EMA demos. */
export function generateEmaSeries(): TrendCandle[] {
  const out: TrendCandle[] = [];
  let price = 100;
  for (let i = 0; i < 48; i++) {
    const drift = i < 28 ? 0.35 : i < 36 ? -0.15 : 0.45;
    const noise = Math.sin(i * 0.7) * 0.4;
    const open = price;
    const close = price + drift + noise;
    const high = Math.max(open, close) + 0.55;
    const low = Math.min(open, close) - 0.5;
    out.push(candle(open, high, low, close, 80 + i));
    price = close;
  }
  return out;
}

/** Price path for EMA interactive slider (index 0..n). */
export function generateEmaInteractivePath(priceOffset: number): TrendCandle[] {
  const base = generateEmaSeries();
  return base.map((c) =>
    candle(c.open + priceOffset, c.high + priceOffset, c.low + priceOffset, c.close + priceOffset, c.volume),
  );
}

export function generateTimeframeSeries(tf: "daily" | "4h" | "1h" | "15m"): TrendCandle[] {
  switch (tf) {
    case "daily":
      return generateBullishTrend();
    case "4h":
      return [
        ...generateBullishTrend().slice(0, 6),
        candle(106.4, 107.2, 104.8, 105.4, 100),
        candle(105.4, 108.8, 105.2, 108.2, 120),
      ];
    case "1h":
      return generateAnatomySeries("pullback");
    case "15m":
      return generateAnatomySeries("continuation");
    default:
      return generateBullishTrend();
  }
}

function pathToCandles(
  path: number[],
  rng: () => number,
  volatility = 0.55,
): TrendCandle[] {
  const out: TrendCandle[] = [];
  for (let i = 0; i < path.length; i++) {
    const close = path[i]!;
    const open = i === 0 ? close - (rng() - 0.5) : path[i - 1]!;
    const wick = volatility * (0.4 + rng());
    const high = Math.max(open, close) + wick;
    const low = Math.min(open, close) - wick;
    out.push(candle(open, high, low, close, 80 + Math.floor(rng() * 60)));
  }
  return out;
}

/** Seeded random market of a given bias for quiz / practice. */
export function generateRandomBiasChart(bias: TrendBias, seed: number): TrendCandle[] {
  const rng = createRng(seed);
  const n = 12 + Math.floor(rng() * 4);
  const path: number[] = [];
  let price = 100 + rng() * 8;

  for (let i = 0; i < n; i++) {
    if (bias === "bullish") {
      const step = i % 3 === 2 ? -0.6 - rng() * 0.8 : 1.1 + rng() * 1.4;
      price += step;
    } else if (bias === "bearish") {
      const step = i % 3 === 2 ? 0.6 + rng() * 0.8 : -(1.1 + rng() * 1.4);
      price += step;
    } else {
      price += (rng() - 0.5) * 2.2;
      price = 100 + Math.tanh((price - 100) / 6) * 4;
    }
    path.push(Number(price.toFixed(2)));
  }

  return pathToCandles(path, rng, bias === "range" ? 0.7 : 0.55);
}

export function classifyBiasFromSeed(seed: number): TrendBias {
  const mod = seed % 3;
  if (mod === 0) return "bullish";
  if (mod === 1) return "bearish";
  return "range";
}
