"use client";

import { cn } from "@/lib/utils";

import type { StopQuality, TradeLevels } from "../../types";
import {
  classifyStop,
  estimateProbability,
  formatPrice,
  formatRr,
  potentialGainPct,
  riskReward,
} from "../../utils/math";

interface PositionOverlayProps {
  levels: TradeLevels;
  structureBuffer: number;
  trendAligned?: boolean;
  mode?: "stop" | "tp" | "both";
  onStopChange?: (price: number) => void;
  onTpChange?: (price: number) => void;
  className?: string;
}

const STOP_COPY: Record<StopQuality, { title: string; body: string; tone: string }> = {
  "too-tight": {
    title: "Too tight",
    body: "Normal wick noise will stop you out before the idea can work.",
    tone: "text-amber-300 border-amber-400/30 bg-amber-400/10",
  },
  good: {
    title: "Good stop",
    body: "Beyond structure with room to breathe — risk is defined cleanly.",
    tone: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
  },
  "too-wide": {
    title: "Too wide",
    body: "RR collapses and a failed idea becomes an expensive lesson.",
    tone: "text-rose-300 border-rose-400/30 bg-rose-400/10",
  },
};

export function PositionOverlay({
  levels,
  structureBuffer,
  trendAligned = true,
  mode = "both",
  onStopChange,
  onTpChange,
  className,
}: PositionOverlayProps) {
  const rr = riskReward(levels);
  const stopQuality = classifyStop(levels.entry, levels.stop, structureBuffer);
  const stopMeta = STOP_COPY[stopQuality];
  const gain = potentialGainPct(levels);
  const probability = estimateProbability(rr, levels.side, trendAligned);

  return (
    <div className={cn("grid gap-3 sm:grid-cols-2", className)}>
      {(mode === "stop" || mode === "both") && (
        <div className="space-y-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-semibold text-white">Stop loss</h4>
            <span className="text-xs text-white/45">{formatPrice(levels.stop)}</span>
          </div>
          <label className="block space-y-2">
            <span className="sr-only">Drag stop price</span>
            <input
              type="range"
              min={levels.side === "long" ? levels.entry - structureBuffer * 2.4 : levels.entry}
              max={levels.side === "long" ? levels.entry : levels.entry + structureBuffer * 2.4}
              step={0.05}
              value={levels.stop}
              aria-label="Stop loss price"
              onChange={(e) => onStopChange?.(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-rose-400"
            />
          </label>
          <div className={cn("rounded-xl border px-3 py-2 text-xs", stopMeta.tone)}>
            <p className="font-semibold">{stopMeta.title}</p>
            <p className="mt-0.5 opacity-90">{stopMeta.body}</p>
          </div>
        </div>
      )}

      {(mode === "tp" || mode === "both") && (
        <div className="space-y-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-semibold text-white">Take profit</h4>
            <span className="text-xs text-white/45">{formatPrice(levels.takeProfit)}</span>
          </div>
          <label className="block space-y-2">
            <span className="sr-only">Drag take profit price</span>
            <input
              type="range"
              min={levels.side === "long" ? levels.entry : levels.entry - structureBuffer * 3}
              max={levels.side === "long" ? levels.entry + structureBuffer * 3 : levels.entry}
              step={0.05}
              value={levels.takeProfit}
              aria-label="Take profit price"
              onChange={(e) => onTpChange?.(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-emerald-400"
            />
          </label>
          <dl className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-lg bg-white/[0.04] px-2 py-2">
              <dt className="text-white/40">RR</dt>
              <dd className="mt-0.5 font-semibold text-sky-300">{formatRr(rr)}</dd>
            </div>
            <div className="rounded-lg bg-white/[0.04] px-2 py-2">
              <dt className="text-white/40">Gain</dt>
              <dd className="mt-0.5 font-semibold text-emerald-300">{gain.toFixed(2)}%</dd>
            </div>
            <div className="rounded-lg bg-white/[0.04] px-2 py-2">
              <dt className="text-white/40">Prob*</dt>
              <dd className="mt-0.5 font-semibold text-white">{Math.round(probability * 100)}%</dd>
            </div>
          </dl>
          <p className="text-[10px] text-white/35">
            *Educational estimate only — not a forecast or financial advice.
          </p>
        </div>
      )}
    </div>
  );
}
