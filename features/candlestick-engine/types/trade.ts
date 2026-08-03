/** Side of an open paper trade. */
export type TradeSide = "long" | "short";

/** Open paper position. */
export interface OpenPosition {
  side: TradeSide;
  entryPrice: number;
  entryIndex: number;
  entryTime: number;
  size: number;
  stopLoss: number | null;
  takeProfit: number | null;
  riskPercent: number | null;
}

/** Closed trade record for history. */
export interface ClosedTrade {
  side: TradeSide;
  entryPrice: number;
  exitPrice: number;
  entryIndex: number;
  exitIndex: number;
  entryTime: number;
  exitTime: number;
  size: number;
  pnl: number;
  riskReward: number | null;
}

/** Paper account summary. */
export interface AccountState {
  balance: number;
  equity: number;
  peakEquity: number;
  winCount: number;
  lossCount: number;
}

/** Aggregated trade metrics returned by TradeEngine. */
export interface TradeMetrics {
  pnl: number;
  rr: number | null;
  risk: number | null;
  winRate: number;
  drawdown: number;
  openPosition: OpenPosition | null;
}
