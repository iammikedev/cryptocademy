import type { EntryCandle } from "../types";

function c(
  open: number,
  high: number,
  low: number,
  close: number,
  volume: number,
  label?: string,
): EntryCandle {
  return {
    open,
    high: Math.max(high, open, close),
    low: Math.min(low, open, close),
    close,
    volume,
    label,
  };
}

/** Classic HH → HL → HH → pullback → rejection → continuation. */
export function generateTrendContinuation(): EntryCandle[] {
  return [
    c(100, 101.8, 99.6, 101.4, 420),
    c(101.4, 103.2, 101.1, 102.9, 460, "HH"),
    c(102.9, 103.4, 101.8, 102.2, 380),
    c(102.2, 102.8, 100.6, 101.1, 360, "HL"),
    c(101.1, 103.6, 100.9, 103.2, 520),
    c(103.2, 105.1, 103, 104.8, 580, "HH"),
    c(104.8, 105.2, 103.4, 103.8, 340),
    c(103.8, 104.1, 102.4, 102.8, 320, "Pullback"),
    c(102.8, 103.2, 102.1, 102.4, 300),
    c(102.4, 103.6, 102, 103.4, 480, "Rejection"),
    c(103.4, 105.8, 103.2, 105.5, 720, "Break"),
    c(105.5, 107.2, 105.2, 106.8, 640, "Continuation"),
    c(106.8, 108.4, 106.5, 108.1, 600),
  ];
}

/** Compression → breakout → retest → continuation. */
export function generateBreakoutRetest(): EntryCandle[] {
  return [
    c(100, 101.2, 99.4, 100.6, 280),
    c(100.6, 101.4, 99.8, 100.2, 260),
    c(100.2, 101.1, 99.6, 100.8, 270),
    c(100.8, 101.3, 99.9, 100.4, 250),
    c(100.4, 101.2, 99.7, 100.9, 280, "Compression"),
    c(100.9, 101.5, 100.2, 101.1, 300),
    c(101.1, 104.8, 101, 104.4, 920, "Breakout"),
    c(104.4, 105, 103.2, 103.6, 480),
    c(103.6, 104.1, 101.6, 102.2, 420, "Retest"),
    c(102.2, 103.4, 101.9, 103.1, 560, "Hold"),
    c(103.1, 105.6, 103, 105.2, 700, "Continuation"),
    c(105.2, 106.8, 105, 106.4, 620),
  ];
}

/** Weak / false breakout comparison series. */
export function generateFalseBreakout(): EntryCandle[] {
  return [
    c(100, 101.1, 99.5, 100.5, 240),
    c(100.5, 101.2, 99.8, 100.3, 230),
    c(100.3, 101, 99.6, 100.7, 250),
    c(100.7, 101.3, 100, 100.4, 220),
    c(100.4, 102.4, 100.2, 102.1, 380, "Weak BO"),
    c(102.1, 102.5, 100.1, 100.4, 520, "Fail"),
    c(100.4, 100.8, 98.6, 99, 560),
    c(99, 99.4, 97.8, 98.2, 480),
  ];
}

/** Downtrend → liquidity sweep → hammer → engulfing → reverse. */
export function generateReversal(): EntryCandle[] {
  return [
    c(112, 112.4, 110.2, 110.6, 420),
    c(110.6, 111, 108.8, 109.2, 440),
    c(109.2, 109.6, 107.4, 107.8, 460),
    c(107.8, 108.2, 106, 106.4, 480),
    c(106.4, 106.8, 104.6, 105, 500, "Downtrend"),
    c(105, 105.4, 102.2, 103.8, 780, "Sweep"),
    c(103.8, 105.6, 103.4, 105.2, 620, "Hammer"),
    c(105.2, 108.4, 104.8, 108, 840, "Engulfing"),
    c(108, 110.2, 107.6, 109.8, 700, "Reversal"),
    c(109.8, 112, 109.4, 111.6, 660),
  ];
}

/** Dedicated liquidity sweep narrative. */
export function generateLiquiditySweep(): EntryCandle[] {
  return [
    c(100, 101.4, 99.6, 101, 360),
    c(101, 102.2, 100.6, 101.8, 380),
    c(101.8, 102.6, 101.2, 101.6, 340),
    c(101.6, 102.4, 100.8, 101.2, 350),
    c(101.2, 101.8, 100.4, 100.8, 360),
    c(100.8, 101.4, 99.2, 99.6, 400),
    c(99.6, 100.2, 98.8, 99.2, 420),
    c(99.2, 99.8, 98.6, 99, 440),
    c(99, 99.4, 96.4, 97.8, 920, "Sweep"),
    c(97.8, 100.6, 97.4, 100.2, 780, "Reject"),
    c(100.2, 102.8, 99.8, 102.4, 700, "Institutions"),
    c(102.4, 104.6, 102, 104.2, 640),
  ];
}

/** Simulator seed chart — ambiguous enough to require judgment. */
export function generateSimulatorSeries(seed = 7): EntryCandle[] {
  const out: EntryCandle[] = [];
  let price = 100;
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  for (let i = 0; i < 48; i++) {
    const drift = i < 20 ? 0.18 : i < 32 ? -0.05 : 0.22;
    const noise = (rand() - 0.48) * 1.4;
    const open = price;
    const close = open + drift + noise;
    const wickUp = rand() * 0.7;
    const wickDown = rand() * 0.7;
    const high = Math.max(open, close) + wickUp;
    const low = Math.min(open, close) - wickDown;
    const volume = 280 + rand() * 520 + (i === 34 ? 400 : 0);
    out.push(c(open, high, low, close, volume));
    price = close;
  }
  return out;
}
