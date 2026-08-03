"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCandlestickEngine } from "../hooks/use-candlestick-engine";
import { useTradeStore } from "../stores/trade-store";

interface TradePanelProps {
  className?: string;
}

function formatPercent(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

function formatMoney(value: number): string {
  return value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function TradePanel({ className }: TradePanelProps) {
  const { engine, snapshot } = useCandlestickEngine();
  const metrics = useTradeStore();
  const position = metrics.openPosition;

  const currentCandle = snapshot?.candles[snapshot.candles.length - 1];
  const currentPrice = currentCandle?.close ?? 0;
  const currentIndex = snapshot?.replay.index ?? 0;
  const currentTime = currentCandle?.time ?? Date.now();

  const openLong = () => {
    engine.trade.openLong({
      price: currentPrice,
      index: currentIndex,
      time: currentTime,
      size: 1,
      stopLoss: currentPrice * 0.98,
      takeProfit: currentPrice * 1.04,
      riskPercent: 0.02,
    });
    useTradeStore.getState().setMetrics(engine.trade.getMetrics());
  };

  const openShort = () => {
    engine.trade.openShort({
      price: currentPrice,
      index: currentIndex,
      time: currentTime,
      size: 1,
      stopLoss: currentPrice * 1.02,
      takeProfit: currentPrice * 0.96,
      riskPercent: 0.02,
    });
    useTradeStore.getState().setMetrics(engine.trade.getMetrics());
  };

  const close = () => {
    engine.trade.closeTrade(currentPrice, currentIndex, currentTime);
    useTradeStore.getState().setMetrics(engine.trade.getMetrics());
  };

  const moveStop = () => {
    if (!position) return;
    const nextSl =
      position.side === "long" ? currentPrice * 0.99 : currentPrice * 1.01;
    engine.trade.updateStops(nextSl);
    useTradeStore.getState().setMetrics(engine.trade.getMetrics());
  };

  const moveTp = () => {
    if (!position) return;
    const nextTp =
      position.side === "long" ? currentPrice * 1.03 : currentPrice * 0.97;
    engine.trade.updateTakeProfit(nextTp);
    useTradeStore.getState().setMetrics(engine.trade.getMetrics());
  };

  return (
    <section
      className={cn(
        "space-y-3 rounded-xl border border-border/50 bg-[var(--glass-bg)] p-3 shadow-[var(--elevation-glass)] backdrop-blur-[var(--glass-blur)]",
        className,
      )}
      aria-label="Paper trade panel"
    >
      <div>
        <h2 className="text-sm font-semibold text-foreground">Paper trade</h2>
        <p className="text-xs text-muted-foreground">
          Simulated positions for learning — not live trading or financial advice.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={openLong} disabled={!!position}>
          Go Long
        </Button>
        <Button type="button" size="sm" variant="secondary" onClick={openShort} disabled={!!position}>
          Go Short
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={moveStop} disabled={!position}>
          Move Stop
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={moveTp} disabled={!position}>
          Move TP
        </Button>
        <Button type="button" size="sm" variant="destructive" onClick={close} disabled={!position}>
          Close
        </Button>
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
        <div>
          <dt className="text-muted-foreground">PnL</dt>
          <dd className="font-mono font-medium text-foreground">{formatMoney(metrics.pnl)}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">R:R</dt>
          <dd className="font-mono font-medium text-foreground">
            {metrics.rr !== null ? metrics.rr.toFixed(2) : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Risk</dt>
          <dd className="font-mono font-medium text-foreground">
            {metrics.risk !== null ? formatPercent(metrics.risk) : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Win %</dt>
          <dd className="font-mono font-medium text-foreground">{formatPercent(metrics.winRate)}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Drawdown</dt>
          <dd className="font-mono font-medium text-foreground">{formatPercent(metrics.drawdown)}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Position</dt>
          <dd className="font-mono font-medium capitalize text-foreground">
            {position ? position.side : "flat"}
          </dd>
        </div>
      </dl>
    </section>
  );
}
