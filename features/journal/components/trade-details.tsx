"use client";

import { AnimatePresence, motion } from "motion/react";
import { Pencil, Pin, Star, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { slideInRight } from "@/features/journal/animations/variants";
import { formatPercent, formatPrice, formatRr, formatUsd } from "@/features/journal/lib/format";
import type { Trade } from "@/features/journal/types/trade";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

interface TradeDetailsProps {
  trade: Trade | null;
  onClose: () => void;
  onEdit: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onTogglePinned: (id: string) => void;
}

function Metric({ label, value, tone }: { label: string; value: string; tone?: "profit" | "loss" }) {
  return (
    <div className="rounded-xl border border-white/6 bg-white/[0.03] p-3">
      <p className="text-[11px] tracking-wide text-muted-foreground uppercase">{label}</p>
      <p
        className={cn(
          "mt-1 text-sm font-semibold tabular-nums",
          tone === "profit" && "text-[var(--badge-profit)]",
          tone === "loss" && "text-[var(--badge-loss)]",
        )}
      >
        {value}
      </p>
    </div>
  );
}

export function TradeDetails({
  trade,
  onClose,
  onEdit,
  onToggleFavorite,
  onTogglePinned,
}: TradeDetailsProps) {
  const reduced = useReducedMotion();

  return (
    <AnimatePresence>
      {trade ? (
        <>
          <motion.button
            type="button"
            aria-label="Close trade details"
            className="fixed inset-0 z-40 bg-black/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="trade-details-title"
            variants={slideInRight}
            initial={reduced ? false : "hidden"}
            animate="visible"
            exit="exit"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col border-l border-white/10 bg-[oklch(0.16_0.02_255_/0.96)] shadow-2xl backdrop-blur-2xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-white/8 px-5 py-4">
              <div>
                <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Trade detail</p>
                <h2 id="trade-details-title" className="mt-1 text-2xl font-semibold tracking-tight">
                  {trade.coin} {trade.direction}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {trade.date} · {trade.timeframe} · {trade.setup}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <Button type="button" size="icon" variant="ghost" onClick={() => onToggleFavorite(trade.id)}>
                  <Star className={cn("size-4", trade.favorite && "fill-amber-400 text-amber-400")} />
                </Button>
                <Button type="button" size="icon" variant="ghost" onClick={() => onTogglePinned(trade.id)}>
                  <Pin className={cn("size-4", trade.pinned && "text-sky-400")} />
                </Button>
                <Button type="button" size="icon" variant="ghost" onClick={() => onEdit(trade.id)}>
                  <Pencil className="size-4" />
                </Button>
                <Button type="button" size="icon" variant="ghost" onClick={onClose}>
                  <X className="size-4" />
                </Button>
              </div>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
              <div className="flex flex-wrap gap-2">
                <Badge variant={trade.direction === "Long" ? "long" : "short"}>{trade.direction}</Badge>
                <Badge variant="outline">Grade {trade.grade}</Badge>
                <Badge variant={trade.netPnL >= 0 ? "profit" : "loss"}>
                  {formatUsd(trade.netPnL, { signed: true })}
                </Badge>
                {trade.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                <Metric label="Entry" value={formatPrice(trade.entryPrice)} />
                <Metric label="Exit" value={formatPrice(trade.exitPrice)} />
                <Metric label="Stop" value={formatPrice(trade.stopLoss)} />
                <Metric label="Take profit" value={formatPrice(trade.takeProfit)} />
                <Metric label="Risk" value={formatPercent(trade.riskPercent)} />
                <Metric label="Reward / Risk" value={formatRr(trade.rewardRiskRatio)} />
                <Metric label="Position" value={String(trade.positionSize)} />
                <Metric label="Gross PnL" value={formatUsd(trade.grossPnL, { signed: true })} tone={trade.grossPnL >= 0 ? "profit" : "loss"} />
                <Metric label="Net PnL" value={formatUsd(trade.netPnL, { signed: true })} tone={trade.netPnL >= 0 ? "profit" : "loss"} />
                <Metric label="Fees" value={formatUsd(trade.fees + trade.fundingFees)} />
                <Metric label="Confidence" value={`${trade.confidence}/10`} />
                <Metric label="Duration" value={`${trade.durationMinutes}m`} />
              </div>

              {trade.screenshots.length > 0 ? (
                <section className="space-y-2">
                  <h3 className="text-sm font-medium">Screenshots</h3>
                  <div className="grid gap-2">
                    {trade.screenshots.map((shot) => (
                      <div key={shot.id} className="overflow-hidden rounded-xl border border-white/8">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={shot.url} alt={shot.caption ?? "Trade chart"} className="max-h-64 w-full object-cover" />
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}

              <section className="space-y-2">
                <h3 className="text-sm font-medium">Emotion</h3>
                <p className="text-sm text-muted-foreground">
                  {trade.emotionBefore} before → {trade.emotionAfter} after
                </p>
              </section>

              {trade.mistakes.length > 0 ? (
                <section className="space-y-2">
                  <h3 className="text-sm font-medium">Mistakes</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {trade.mistakes.map((mistake) => (
                      <Badge key={mistake} variant="destructive">
                        {mistake}
                      </Badge>
                    ))}
                  </div>
                </section>
              ) : null}

              <section className="space-y-2">
                <h3 className="text-sm font-medium">Notes</h3>
                <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">
                  {trade.notes || "No notes"}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-medium">Lessons</h3>
                <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">
                  {trade.lessons || "No lessons captured"}
                </p>
              </section>

              <Separator />

              <section className="space-y-3">
                <h3 className="text-sm font-medium">Timeline</h3>
                <ol className="space-y-3 border-l border-white/10 pl-4 text-sm">
                  <li>
                    <p className="text-xs text-muted-foreground">Created</p>
                    <p>{new Date(trade.createdAt).toLocaleString()}</p>
                  </li>
                  <li>
                    <p className="text-xs text-muted-foreground">Updated</p>
                    <p>{new Date(trade.updatedAt).toLocaleString()}</p>
                  </li>
                  <li>
                    <p className="text-xs text-muted-foreground">Session outcome</p>
                    <p>{trade.netPnL >= 0 ? "Added expectancy" : "Paid tuition — process the lesson"}</p>
                  </li>
                </ol>
              </section>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
