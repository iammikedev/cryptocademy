import { IndicatorEngine } from "../core/indicator-engine";

const engine = new IndicatorEngine();

export const computeEma = engine.computeEma.bind(engine);
export const computeVwap = engine.computeVwap.bind(engine);
export const computeAtr = engine.computeAtr.bind(engine);
export const computeRsi = engine.computeRsi.bind(engine);
export const computeMacd = engine.computeMacd.bind(engine);
export const computeAll = engine.computeAll.bind(engine);

export { IndicatorEngine } from "../core/indicator-engine";
export type { IndicatorBundle } from "../core/indicator-engine";

export {
  ATR_PERIOD,
  DEFAULT_ATR_PERIOD,
  DEFAULT_RSI_PERIOD,
  EMA_PERIODS,
  MACD,
  MACD_PARAMS,
  RSI_PERIOD,
} from "../utils/constants";

export type { IndicatorId, MacdSeries } from "../types/indicator";
