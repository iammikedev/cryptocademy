/**
 * Formatting helpers for price scales, volume, timestamps, and PnL.
 */

/**
 * Format a price with fixed decimal places.
 */
export function formatPrice(price: number, decimals = 2): string {
  return price.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Format volume with K/M suffixes.
 */
export function formatVolume(volume: number): string {
  if (volume >= 1_000_000) return `${(volume / 1_000_000).toFixed(2)}M`;
  if (volume >= 1_000) return `${(volume / 1_000).toFixed(1)}K`;
  return Math.round(volume).toString();
}

/**
 * Format a Unix epoch timestamp for chart labels.
 */
export function formatTimestamp(time: number): string {
  const date = new Date(time);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

/**
 * Format profit/loss with sign and currency-style decimals.
 */
export function formatPnl(pnl: number, decimals = 2): string {
  const sign = pnl >= 0 ? "+" : "";
  return `${sign}${formatPrice(pnl, decimals)}`;
}

/**
 * Format a fractional value as a percentage string.
 */
export function formatPercent(value: number, decimals = 0): string {
  return `${(value * 100).toFixed(decimals)}%`;
}
