"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Expand, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/features/journal/components/glass-card";
import type { Trade, TradeScreenshot } from "@/features/journal/types/trade";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

interface GalleryItem extends TradeScreenshot {
  tradeId: string;
  coin: string;
  setup: string;
}

interface ScreenshotGalleryProps {
  trades: Trade[];
  onSelectTrade?: (id: string) => void;
}

export function ScreenshotGallery({ trades, onSelectTrade }: ScreenshotGalleryProps) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<GalleryItem | null>(null);
  const [kindFilter, setKindFilter] = useState<"all" | TradeScreenshot["kind"]>("all");

  const items = useMemo(() => {
    const collected: GalleryItem[] = [];
    for (const trade of trades) {
      for (const shot of trade.screenshots) {
        collected.push({
          ...shot,
          tradeId: trade.id,
          coin: trade.coin,
          setup: trade.setup,
        });
      }
    }
    return collected;
  }, [trades]);

  const visible = items.filter((item) => kindFilter === "all" || item.kind === kindFilter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(["all", "before", "after", "annotation"] as const).map((kind) => (
          <Button
            key={kind}
            type="button"
            size="sm"
            variant={kindFilter === kind ? "secondary" : "outline"}
            onClick={() => setKindFilter(kind)}
          >
            {kind === "all" ? "All" : kind}
          </Button>
        ))}
      </div>

      {visible.length === 0 ? (
        <GlassCard hover={false} className="flex min-h-56 flex-col items-center justify-center gap-2 text-center">
          <p className="text-sm font-medium">No screenshots yet</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Attach before/after charts when logging a trade to build a visual playbook.
          </p>
        </GlassCard>
      ) : (
        <div className="columns-1 gap-3 sm:columns-2 xl:columns-3">
          {visible.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              className="mb-3 w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] text-left"
              onClick={() => setActive(item)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.url}
                alt={item.caption ?? `${item.coin} chart`}
                className="h-auto w-full object-cover"
                loading="lazy"
              />
              <div className="flex items-center justify-between gap-2 p-3">
                <div>
                  <p className="text-sm font-medium">
                    {item.coin} · {item.setup}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.caption ?? "Chart screenshot"}</p>
                </div>
                <Badge variant="outline">{item.kind}</Badge>
              </div>
            </motion.button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Screenshot fullscreen"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={reduced ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className={cn("relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl bg-card")}
              onClick={(event) => event.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={active.url} alt={active.caption ?? "Trade screenshot"} className="max-h-[75vh] w-full object-contain" />
              <div className="flex items-center justify-between gap-3 border-t border-border p-4">
                <div>
                  <p className="font-medium">
                    {active.coin} · {active.setup}
                  </p>
                  <p className="text-sm text-muted-foreground">{active.caption}</p>
                </div>
                <div className="flex gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => onSelectTrade?.(active.tradeId)}>
                    <Expand className="size-4" aria-hidden="true" />
                    Open trade
                  </Button>
                  <Button type="button" variant="ghost" size="sm" onClick={() => setActive(null)}>
                    <X className="size-4" aria-hidden="true" />
                    Close
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
