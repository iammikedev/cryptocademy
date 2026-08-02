"use client";

import { cn } from "@/lib/utils";

import type { EmaVisibility } from "../../types";

interface EmaToggleProps {
  value: EmaVisibility;
  onChange: (patch: Partial<EmaVisibility>) => void;
  className?: string;
}

const OPTIONS: Array<{ key: keyof EmaVisibility; label: string; color: string }> = [
  { key: "ema20", label: "EMA 20", color: "#2DD4BF" },
  { key: "ema50", label: "EMA 50", color: "#60A5FA" },
  { key: "ema200", label: "EMA 200", color: "#A78BFA" },
];

export function EmaToggle({ value, onChange, className }: EmaToggleProps) {
  return (
    <div
      className={cn("flex flex-wrap gap-2", className)}
      role="group"
      aria-label="EMA visibility toggles"
    >
      {OPTIONS.map((opt) => {
        const active = value[opt.key];
        return (
          <button
            key={opt.key}
            type="button"
            onClick={() => onChange({ [opt.key]: !active })}
            aria-pressed={active}
            className={cn(
              "rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tr-accent)]/40",
              active
                ? "border-white/15 bg-white/10 text-white"
                : "border-white/5 bg-white/[0.02] text-white/45 hover:text-white/70",
            )}
          >
            <span
              className="mr-2 inline-block size-2 rounded-full"
              style={{ background: active ? opt.color : "rgba(255,255,255,0.25)" }}
              aria-hidden
            />
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
