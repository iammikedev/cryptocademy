/**
 * Resolve CSS custom property colors from the document for canvas painting.
 */

export interface ChartTheme {
  background: string;
  foreground: string;
  mutedForeground: string;
  up: string;
  down: string;
  grid: string;
  crosshair: string;
  volume: string;
  ema20: string;
  ema50: string;
  ema200: string;
  vwap: string;
  macd: string;
  macdSignal: string;
  macdHistogram: string;
  smcBullish: string;
  smcBearish: string;
  smcNeutral: string;
  tradeLong: string;
  tradeShort: string;
  selection: string;
}

const FALLBACK: ChartTheme = {
  background: "#0f1219",
  foreground: "#e2e8f0",
  mutedForeground: "#94a3b8",
  up: "#22c55e",
  down: "#ef4444",
  grid: "rgba(255,255,255,0.06)",
  crosshair: "rgba(255,255,255,0.35)",
  volume: "#3b82f6",
  ema20: "#60a5fa",
  ema50: "#a78bfa",
  ema200: "#f59e0b",
  vwap: "#ec4899",
  macd: "#60a5fa",
  macdSignal: "#f59e0b",
  macdHistogram: "rgba(96,165,250,0.5)",
  smcBullish: "rgba(34,197,94,0.25)",
  smcBearish: "rgba(239,68,68,0.25)",
  smcNeutral: "rgba(148,163,184,0.2)",
  tradeLong: "#22c55e",
  tradeShort: "#ef4444",
  selection: "#60a5fa",
};

const HIGH_CONTRAST: Partial<ChartTheme> = {
  up: "#00ff88",
  down: "#ff4444",
  grid: "rgba(255,255,255,0.18)",
  crosshair: "rgba(255,255,255,0.7)",
  foreground: "#ffffff",
  mutedForeground: "#cbd5e1",
};

function readVar(name: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

export interface ResolveChartThemeOptions {
  highContrast?: boolean;
}

export function resolveChartTheme(options?: ResolveChartThemeOptions): ChartTheme {
  const theme: ChartTheme = {
    background: readVar("--background", FALLBACK.background),
    foreground: readVar("--foreground", FALLBACK.foreground),
    mutedForeground: readVar("--muted-foreground", FALLBACK.mutedForeground),
    up: readVar("--chart-up", FALLBACK.up),
    down: readVar("--chart-down", FALLBACK.down),
    grid: readVar("--chart-grid", FALLBACK.grid),
    crosshair: readVar("--chart-crosshair", FALLBACK.crosshair),
    volume: readVar("--chart-volume", FALLBACK.volume),
    ema20: readVar("--chart-ema", FALLBACK.ema20),
    ema50: readVar("--chart-trend", FALLBACK.ema50),
    ema200: readVar("--chart-vwap", FALLBACK.ema200),
    vwap: readVar("--chart-vwap", FALLBACK.vwap),
    macd: readVar("--chart-ema", FALLBACK.macd),
    macdSignal: readVar("--chart-trend", FALLBACK.macdSignal),
    macdHistogram: FALLBACK.macdHistogram,
    smcBullish: readVar("--chart-up", FALLBACK.smcBullish),
    smcBearish: readVar("--chart-down", FALLBACK.smcBearish),
    smcNeutral: FALLBACK.smcNeutral,
    tradeLong: readVar("--chart-up", FALLBACK.tradeLong),
    tradeShort: readVar("--chart-down", FALLBACK.tradeShort),
    selection: readVar("--chart-accent", FALLBACK.selection),
  };

  if (options?.highContrast) {
    return { ...theme, ...HIGH_CONTRAST };
  }

  return theme;
}
