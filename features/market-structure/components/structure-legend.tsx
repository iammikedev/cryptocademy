"use client";

import { cn } from "@/lib/utils";

const ITEMS = [
  { label: "HH / HL", color: "#4ADE80", hint: "Bullish structure" },
  { label: "LH / LL", color: "#F87171", hint: "Bearish structure" },
  { label: "BOS", color: "#60A5FA", hint: "With-trend break" },
  { label: "CHOCH", color: "#A78BFA", hint: "Against-trend shift" },
  { label: "Liquidity", color: "#FACC15", hint: "Equal highs / lows" },
] as const;

interface StructureLegendProps {
  className?: string;
}

export function StructureLegend({ className }: StructureLegendProps) {
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center gap-3 rounded-2xl border border-white/5 bg-[#141A22]/70 px-3 py-2 text-[11px]",
        className,
      )}
      aria-label="Structure legend"
    >
      {ITEMS.map((item) => (
        <li key={item.label} className="flex items-center gap-1.5 text-white/60">
          <span
            className="size-2.5 rounded-full shadow-[0_0_8px_currentColor]"
            style={{ backgroundColor: item.color, color: item.color }}
            aria-hidden
          />
          <span className="font-medium text-white/80">{item.label}</span>
          <span className="hidden sm:inline text-white/35">· {item.hint}</span>
        </li>
      ))}
    </ul>
  );
}
