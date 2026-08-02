/**
 * Resolve CSS custom property colors from the document for canvas painting.
 */
export interface ChartThemeColors {
  background: string;
  grid: string;
  up: string;
  down: string;
  neutral: string;
  volume: string;
  ema: string;
  emaMid: string;
  emaSlow: string;
  crosshair: string;
  text: string;
  textMuted: string;
  support: string;
  resistance: string;
  liquidity: string;
  fvg: string;
  orderBlock: string;
  trend: string;
}

const FALLBACK: ChartThemeColors = {
  background: "#0f1219",
  grid: "rgba(255,255,255,0.06)",
  up: "#22c55e",
  down: "#ef4444",
  neutral: "#94a3b8",
  volume: "#3b82f6",
  ema: "#60a5fa",
  emaMid: "#a78bfa",
  emaSlow: "#f59e0b",
  crosshair: "rgba(255,255,255,0.35)",
  text: "#e2e8f0",
  textMuted: "#94a3b8",
  support: "rgba(34,197,94,0.85)",
  resistance: "rgba(239,68,68,0.85)",
  liquidity: "rgba(234,179,8,0.28)",
  fvg: "rgba(168,85,247,0.22)",
  orderBlock: "rgba(56,189,248,0.28)",
  trend: "#60a5fa",
};

function readVar(name: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

export function resolveChartTheme(): ChartThemeColors {
  return {
    background: readVar("--chart-bg", FALLBACK.background),
    grid: readVar("--chart-grid", FALLBACK.grid),
    up: readVar("--chart-up", FALLBACK.up),
    down: readVar("--chart-down", FALLBACK.down),
    neutral: readVar("--chart-neutral", FALLBACK.neutral),
    volume: readVar("--chart-volume", FALLBACK.volume),
    ema: readVar("--chart-ema", FALLBACK.ema),
    emaMid: readVar("--chart-trend", FALLBACK.emaMid),
    emaSlow: readVar("--chart-vwap", FALLBACK.emaSlow),
    crosshair: readVar("--chart-crosshair", FALLBACK.crosshair),
    text: readVar("--text-primary", FALLBACK.text),
    textMuted: readVar("--text-muted", FALLBACK.textMuted),
    support: readVar("--chart-support", FALLBACK.support),
    resistance: readVar("--chart-resistance", FALLBACK.resistance),
    liquidity: readVar("--chart-liquidity", FALLBACK.liquidity),
    fvg: readVar("--chart-fvg", FALLBACK.fvg),
    orderBlock: readVar("--chart-ob", FALLBACK.orderBlock),
    trend: readVar("--chart-trend", FALLBACK.trend),
  };
}
