import type { Candle } from "../types/market";
import type {
  AccountState,
  ClosedTrade,
  OpenPosition,
  TradeMetrics,
  TradeSide,
} from "../types/trade";

export interface OpenTradeParams {
  price: number;
  index: number;
  time: number;
  size: number;
  stopLoss?: number | null;
  takeProfit?: number | null;
  riskPercent?: number | null;
}

/**
 * Educational paper-trading engine with wick-based SL/TP checks.
 * No broker integration — pure math for learning scenarios.
 */
export class TradeEngine {
  private account: AccountState = {
    balance: 10_000,
    equity: 10_000,
    peakEquity: 10_000,
    winCount: 0,
    lossCount: 0,
  };

  private openPosition: OpenPosition | null = null;
  private closedTrades: ClosedTrade[] = [];
  private sessionPnl = 0;

  getAccount(): AccountState {
    return { ...this.account };
  }

  openLong(params: OpenTradeParams): OpenPosition | null {
    return this.open("long", params);
  }

  openShort(params: OpenTradeParams): OpenPosition | null {
    return this.open("short", params);
  }

  updateStops(stopLoss: number | null): void {
    if (!this.openPosition) return;
    this.openPosition = { ...this.openPosition, stopLoss };
  }

  updateTakeProfit(takeProfit: number | null): void {
    if (!this.openPosition) return;
    this.openPosition = { ...this.openPosition, takeProfit };
  }

  closeTrade(price: number, index: number, time: number): ClosedTrade | null {
    if (!this.openPosition) return null;

    const position = this.openPosition;
    const pnl = this.calcPnl(position.side, position.entryPrice, price, position.size);
    const riskReward = this.calcRiskReward(position, price);

    const closed: ClosedTrade = {
      side: position.side,
      entryPrice: position.entryPrice,
      exitPrice: price,
      entryIndex: position.entryIndex,
      exitIndex: index,
      entryTime: position.entryTime,
      exitTime: time,
      size: position.size,
      pnl,
      riskReward,
    };

    this.closedTrades.push(closed);
    this.sessionPnl += pnl;
    this.account.balance += pnl;
    this.account.equity = this.account.balance;
    this.account.peakEquity = Math.max(this.account.peakEquity, this.account.equity);

    if (pnl >= 0) {
      this.account.winCount += 1;
    } else {
      this.account.lossCount += 1;
    }

    this.openPosition = null;
    return closed;
  }

  onCandle(candle: Candle, index: number): ClosedTrade | null {
    if (!this.openPosition) return null;

    const { side, stopLoss, takeProfit } = this.openPosition;

    if (side === "long") {
      if (stopLoss !== null && candle.low <= stopLoss) {
        return this.closeTrade(stopLoss, index, candle.time);
      }
      if (takeProfit !== null && candle.high >= takeProfit) {
        return this.closeTrade(takeProfit, index, candle.time);
      }
    } else {
      if (stopLoss !== null && candle.high >= stopLoss) {
        return this.closeTrade(stopLoss, index, candle.time);
      }
      if (takeProfit !== null && candle.low <= takeProfit) {
        return this.closeTrade(takeProfit, index, candle.time);
      }
    }

    this.markToMarket(candle.close);
    return null;
  }

  getMetrics(): TradeMetrics {
    const totalTrades = this.account.winCount + this.account.lossCount;
    const winRate = totalTrades > 0 ? this.account.winCount / totalTrades : 0;
    const drawdown =
      this.account.peakEquity > 0
        ? (this.account.peakEquity - this.account.equity) / this.account.peakEquity
        : 0;

    const lastTrade = this.closedTrades[this.closedTrades.length - 1];

    return {
      pnl: this.sessionPnl,
      rr: lastTrade?.riskReward ?? null,
      risk: this.openPosition?.riskPercent ?? null,
      winRate,
      drawdown,
      openPosition: this.openPosition ? { ...this.openPosition } : null,
    };
  }

  reset(initialBalance = 10_000): void {
    this.account = {
      balance: initialBalance,
      equity: initialBalance,
      peakEquity: initialBalance,
      winCount: 0,
      lossCount: 0,
    };
    this.openPosition = null;
    this.closedTrades = [];
    this.sessionPnl = 0;
  }

  getClosedTrades(): ClosedTrade[] {
    return [...this.closedTrades];
  }

  private open(side: TradeSide, params: OpenTradeParams): OpenPosition | null {
    if (this.openPosition) return null;

    this.openPosition = {
      side,
      entryPrice: params.price,
      entryIndex: params.index,
      entryTime: params.time,
      size: params.size,
      stopLoss: params.stopLoss ?? null,
      takeProfit: params.takeProfit ?? null,
      riskPercent: params.riskPercent ?? null,
    };

    return { ...this.openPosition };
  }

  private markToMarket(price: number): void {
    if (!this.openPosition) return;
    const unrealized = this.calcPnl(
      this.openPosition.side,
      this.openPosition.entryPrice,
      price,
      this.openPosition.size,
    );
    this.account.equity = this.account.balance + unrealized;
    this.account.peakEquity = Math.max(this.account.peakEquity, this.account.equity);
  }

  private calcPnl(side: TradeSide, entry: number, exit: number, size: number): number {
    const diff = side === "long" ? exit - entry : entry - exit;
    return diff * size;
  }

  private calcRiskReward(position: OpenPosition, exitPrice: number): number | null {
    const { side, entryPrice, stopLoss } = position;
    if (stopLoss === null) return null;

    const risk = side === "long" ? entryPrice - stopLoss : stopLoss - entryPrice;
    if (risk <= 0) return null;

    const reward = side === "long" ? exitPrice - entryPrice : entryPrice - exitPrice;
    return reward / risk;
  }
}
