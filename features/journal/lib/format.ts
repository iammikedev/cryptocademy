export function formatUsd(value: number, opts?: { signed?: boolean }): string {
  const absolute = Math.abs(value).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  if (opts?.signed) {
    if (value > 0) return `+$${absolute}`;
    if (value < 0) return `-$${absolute}`;
  }
  return value < 0 ? `-$${absolute}` : `$${absolute}`;
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function formatRr(value: number): string {
  return `${value.toFixed(2)}R`;
}

export function formatPrice(value: number): string {
  if (value >= 1000) {
    return value.toLocaleString(undefined, { maximumFractionDigits: 2 });
  }
  return value.toLocaleString(undefined, { maximumFractionDigits: 4 });
}

export function pnlTone(value: number): "profit" | "loss" | "neutral" {
  if (value > 0) return "profit";
  if (value < 0) return "loss";
  return "neutral";
}
