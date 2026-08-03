import type { Candle } from "../types/market";

export type DataListener = (candles: Candle[]) => void;

/**
 * Immutable candle series holder with slice and pub/sub.
 */
export class DataEngine {
  private candles: Candle[] = [];
  private listeners = new Set<DataListener>();

  load(candles: Candle[]): void {
    this.candles = [...candles];
    this.notify();
  }

  getCandles(): Candle[] {
    return [...this.candles];
  }

  getCandle(index: number): Candle | null {
    return this.candles[index] ?? null;
  }

  getLength(): number {
    return this.candles.length;
  }

  slice(start: number, end: number): Candle[] {
    const safeStart = Math.max(0, Math.floor(start));
    const safeEnd = Math.min(this.candles.length, Math.ceil(end));
    return this.candles.slice(safeStart, safeEnd);
  }

  subscribe(listener: DataListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    const snapshot = this.getCandles();
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }
}
