"use client";

import { cn } from "@/lib/utils";
import { useMarketStructure } from "../hooks/use-market-structure";
import { useTradingStore } from "../stores/trading-store";
import { formatPrice } from "../utils/format";

interface MarketStructurePanelProps {
  className?: string;
}

export function MarketStructurePanel({ className }: MarketStructurePanelProps) {
  const { bias, lastSwingHigh, lastSwingLow, labeled } = useMarketStructure();
  const currentPrice = useTradingStore((s) => s.currentPrice);

  return (
    <div
      className={cn(
        "rounded-xl border border-border/50 bg-card/80 p-3 text-sm shadow-[var(--elevation-subtle)]",
        className,
      )}
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        Market structure
      </p>
      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="font-mono text-lg tabular-nums">{formatPrice(currentPrice)}</span>
        <BiasBadge bias={bias} />
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
        <div>
          <dt>Last swing high</dt>
          <dd className="font-mono text-foreground">
            {lastSwingHigh ? formatPrice(lastSwingHigh.price) : "—"}
          </dd>
        </div>
        <div>
          <dt>Last swing low</dt>
          <dd className="font-mono text-foreground">
            {lastSwingLow ? formatPrice(lastSwingLow.price) : "—"}
          </dd>
        </div>
      </dl>
      <div className="mt-3 flex flex-wrap gap-1">
        {labeled.slice(-6).map((point) => (
          <span
            key={`${point.index}-${point.label}`}
            className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
          >
            {point.label}@{point.index}
          </span>
        ))}
      </div>
    </div>
  );
}

function BiasBadge({ bias }: { bias: "bullish" | "bearish" | "range" }) {
  const styles =
    bias === "bullish"
      ? "bg-[var(--chart-up)]/15 text-[var(--chart-up)]"
      : bias === "bearish"
        ? "bg-[var(--chart-down)]/15 text-[var(--chart-down)]"
        : "bg-muted text-muted-foreground";

  return (
    <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase", styles)}>
      {bias}
    </span>
  );
}
