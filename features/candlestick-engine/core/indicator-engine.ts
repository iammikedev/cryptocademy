import {
  DEFAULT_ATR_PERIOD,
  DEFAULT_RSI_PERIOD,
  EMA_PERIODS,
  MACD_PARAMS,
} from "../utils/constants";
import type { Candle } from "../types/market";
import type { IndicatorId, MacdSeries } from "../types/indicator";

/** Typical price for VWAP: (high + low + close) / 3. */
function typicalPrice(candle: Candle): number {
  return (candle.high + candle.low + candle.close) / 3;
}

/** Full indicator output aligned to candle indices. */
export interface IndicatorBundle {
  ema20: Array<number | null>;
  ema50: Array<number | null>;
  ema200: Array<number | null>;
  vwap: Array<number | null>;
  atr: Array<number | null>;
  rsi: Array<number | null>;
  macd: MacdSeries;
}

/**
 * Pure indicator computations over OHLCV candles.
 * All series are index-aligned; null until enough bars exist.
 */
export class IndicatorEngine {
  computeEma(candles: Candle[], period: number): Array<number | null> {
    const closes = candles.map((c) => c.close);
    const values: Array<number | null> = Array.from({ length: closes.length }, () => null);
    if (period <= 0 || closes.length === 0) return values;

    const multiplier = 2 / (period + 1);
    let ema: number | null = null;
    let sum = 0;

    for (let i = 0; i < closes.length; i += 1) {
      const close = closes[i];
      if (close === undefined) continue;

      if (i < period - 1) {
        sum += close;
        continue;
      }

      if (i === period - 1) {
        sum += close;
        ema = sum / period;
        values[i] = ema;
        continue;
      }

      if (ema === null) continue;
      ema = (close - ema) * multiplier + ema;
      values[i] = ema;
    }

    return values;
  }

  computeVwap(candles: Candle[]): Array<number | null> {
    const values: Array<number | null> = Array.from({ length: candles.length }, () => null);
    let cumulativeTpVolume = 0;
    let cumulativeVolume = 0;

    for (let i = 0; i < candles.length; i += 1) {
      const candle = candles[i];
      if (!candle) continue;

      const tp = typicalPrice(candle);
      cumulativeTpVolume += tp * candle.volume;
      cumulativeVolume += candle.volume;

      values[i] = cumulativeVolume > 0 ? cumulativeTpVolume / cumulativeVolume : null;
    }

    return values;
  }

  computeAtr(candles: Candle[], period = DEFAULT_ATR_PERIOD): Array<number | null> {
    const values: Array<number | null> = Array.from({ length: candles.length }, () => null);
    if (period <= 0 || candles.length === 0) return values;

    const trueRanges: number[] = [];

    for (let i = 0; i < candles.length; i += 1) {
      const candle = candles[i];
      if (!candle) continue;

      const prev = candles[i - 1];
      const tr =
        prev === undefined
          ? candle.high - candle.low
          : Math.max(
              candle.high - candle.low,
              Math.abs(candle.high - prev.close),
              Math.abs(candle.low - prev.close),
            );

      trueRanges.push(tr);

      if (i < period - 1) continue;

      if (i === period - 1) {
        const sum = trueRanges.slice(0, period).reduce((acc, v) => acc + v, 0);
        values[i] = sum / period;
        continue;
      }

      const prevAtr = values[i - 1];
      if (prevAtr === null || prevAtr === undefined) continue;
      values[i] = (prevAtr * (period - 1) + tr) / period;
    }

    return values;
  }

  computeRsi(candles: Candle[], period = DEFAULT_RSI_PERIOD): Array<number | null> {
    const values: Array<number | null> = Array.from({ length: candles.length }, () => null);
    if (period <= 0 || candles.length < 2) return values;

    let avgGain = 0;
    let avgLoss = 0;

    for (let i = 1; i < candles.length; i += 1) {
      const curr = candles[i];
      const prev = candles[i - 1];
      if (!curr || !prev) continue;

      const change = curr.close - prev.close;
      const gain = change > 0 ? change : 0;
      const loss = change < 0 ? -change : 0;

      if (i <= period) {
        avgGain += gain;
        avgLoss += loss;

        if (i === period) {
          avgGain /= period;
          avgLoss /= period;
          values[i] = this.rsiFromAverages(avgGain, avgLoss);
        }
        continue;
      }

      avgGain = (avgGain * (period - 1) + gain) / period;
      avgLoss = (avgLoss * (period - 1) + loss) / period;
      values[i] = this.rsiFromAverages(avgGain, avgLoss);
    }

    return values;
  }

  computeMacd(candles: Candle[]): MacdSeries {
    const { fast, slow, signal } = MACD_PARAMS;
    const fastEma = this.computeEma(candles, fast);
    const slowEma = this.computeEma(candles, slow);

    const macdLine: Array<number | null> = fastEma.map((fastVal, i) => {
      const slowVal = slowEma[i];
      if (fastVal === null || slowVal === null || slowVal === undefined) return null;
      return fastVal - slowVal;
    });

    const signalLine = this.computeEmaOnNullableSeries(macdLine, signal);

    const histogram: Array<number | null> = macdLine.map((macdVal, i) => {
      const sig = signalLine[i];
      if (macdVal === null || sig === null || sig === undefined) return null;
      return macdVal - sig;
    });

    return { macd: macdLine, signal: signalLine, histogram };
  }

  computeAll(candles: Candle[], enabled: Partial<Record<IndicatorId, boolean>>): IndicatorBundle {
    const isEnabled = (id: IndicatorId): boolean => enabled[id] !== false;

    return {
      ema20: isEnabled("ema20") ? this.computeEma(candles, EMA_PERIODS.fast) : emptySeries(candles.length),
      ema50: isEnabled("ema50") ? this.computeEma(candles, EMA_PERIODS.mid) : emptySeries(candles.length),
      ema200: isEnabled("ema200") ? this.computeEma(candles, EMA_PERIODS.slow) : emptySeries(candles.length),
      vwap: isEnabled("vwap") ? this.computeVwap(candles) : emptySeries(candles.length),
      atr: isEnabled("atr") ? this.computeAtr(candles) : emptySeries(candles.length),
      rsi: isEnabled("rsi") ? this.computeRsi(candles) : emptySeries(candles.length),
      macd: isEnabled("macd")
        ? this.computeMacd(candles)
        : {
            macd: emptySeries(candles.length),
            signal: emptySeries(candles.length),
            histogram: emptySeries(candles.length),
          },
    };
  }

  private rsiFromAverages(avgGain: number, avgLoss: number): number {
    if (avgLoss === 0) return 100;
    const rs = avgGain / avgLoss;
    return 100 - 100 / (1 + rs);
  }

  private computeEmaOnNullableSeries(
    series: Array<number | null>,
    period: number,
  ): Array<number | null> {
    const values: Array<number | null> = Array.from({ length: series.length }, () => null);
    if (period <= 0) return values;

    const multiplier = 2 / (period + 1);
    let ema: number | null = null;
    let sum = 0;
    let count = 0;

    for (let i = 0; i < series.length; i += 1) {
      const val = series[i];
      if (val === null || val === undefined) continue;

      if (count < period - 1) {
        sum += val;
        count += 1;
        continue;
      }

      if (count === period - 1) {
        sum += val;
        count += 1;
        ema = sum / period;
        values[i] = ema;
        continue;
      }

      if (ema === null) continue;
      ema = (val - ema) * multiplier + ema;
      values[i] = ema;
    }

    return values;
  }
}

function emptySeries(length: number): Array<number | null> {
  return Array.from({ length }, () => null);
}
