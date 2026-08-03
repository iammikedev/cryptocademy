/** Visible chart window in index and price space. */
export interface ChartViewport {
  /** First visible candle index (may be fractional for smooth pan). */
  startIndex: number;
  /** Number of candles visible in the viewport. */
  visibleCount: number;
  /** Manual price override; null = auto-fit from visible candles. */
  priceMin: number | null;
  /** Manual price override; null = auto-fit from visible candles. */
  priceMax: number | null;
}
