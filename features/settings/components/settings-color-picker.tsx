"use client";

import { motion } from "motion/react";

import { Label } from "@/components/ui/label";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";
import type { AccentColor } from "@/features/settings/types/settings";

const ACCENT_SWATCHES: Array<{ value: AccentColor; label: string; swatch: string }> = [
  { value: "green", label: "Green", swatch: "oklch(0.72 0.12 165)" },
  { value: "blue", label: "Blue", swatch: "oklch(0.68 0.14 250)" },
  { value: "purple", label: "Purple", swatch: "oklch(0.68 0.14 300)" },
  { value: "orange", label: "Orange", swatch: "oklch(0.72 0.16 55)" },
];

interface SettingsColorPickerProps {
  id: string;
  label: string;
  description?: string;
  value: AccentColor;
  onChange: (value: AccentColor) => void;
  highlightQuery?: string;
  className?: string;
}

function HighlightText({ text, query }: { text: string; query?: string }) {
  if (!query?.trim()) return <>{text}</>;
  const q = query.trim();
  const index = text.toLowerCase().indexOf(q.toLowerCase());
  if (index < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded-sm bg-accent/25 px-0.5 text-inherit">{text.slice(index, index + q.length)}</mark>
      {text.slice(index + q.length)}
    </>
  );
}

export function SettingsColorPicker({
  id,
  label,
  description,
  value,
  onChange,
  highlightQuery,
  className,
}: SettingsColorPickerProps) {
  const reduced = useReducedMotion();

  return (
    <div className={cn("space-y-3 rounded-xl px-1 py-3", className)}>
      <div className="space-y-0.5">
        <Label id={`${id}-label`} className="text-sm font-medium">
          <HighlightText text={label} query={highlightQuery} />
        </Label>
        {description ? (
          <p id={`${id}-desc`} className="text-sm text-muted-foreground text-pretty">
            <HighlightText text={description} query={highlightQuery} />
          </p>
        ) : null}
      </div>
      <div
        role="radiogroup"
        aria-labelledby={`${id}-label`}
        aria-describedby={description ? `${id}-desc` : undefined}
        className="flex flex-wrap gap-2"
      >
        {ACCENT_SWATCHES.map((swatch) => {
          const selected = swatch.value === value;
          return (
            <button
              key={swatch.value}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={swatch.label}
              onClick={() => onChange(swatch.value)}
              className={cn(
                "relative flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-colors",
                "focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                selected
                  ? "border-accent/50 bg-accent/10"
                  : "border-border/60 hover:bg-muted/40",
              )}
            >
              <span
                className="size-4 rounded-full ring-1 ring-black/10 dark:ring-white/15"
                style={{ backgroundColor: swatch.swatch }}
                aria-hidden="true"
              />
              {swatch.label}
              {selected && !reduced ? (
                <motion.span
                  layoutId="accent-picker-ring"
                  className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-accent/50"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
