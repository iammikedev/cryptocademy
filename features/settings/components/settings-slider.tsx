"use client";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

interface SettingsSliderProps {
  id: string;
  label: string;
  description?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  formatValue?: (value: number) => string;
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

export function SettingsSlider({
  id,
  label,
  description,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  formatValue = (v) => String(v),
  highlightQuery,
  className,
}: SettingsSliderProps) {
  return (
    <div className={cn("space-y-3 rounded-xl px-1 py-3", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-0.5">
          <Label htmlFor={id} className="text-sm font-medium">
            <HighlightText text={label} query={highlightQuery} />
          </Label>
          {description ? (
            <p id={`${id}-desc`} className="text-sm text-muted-foreground text-pretty">
              <HighlightText text={description} query={highlightQuery} />
            </p>
          ) : null}
        </div>
        <span className="shrink-0 rounded-md bg-muted/60 px-2 py-0.5 font-mono text-xs tabular-nums">
          {formatValue(value)}
        </span>
      </div>
      <Slider
        id={id}
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={(values) => {
          const next = values[0];
          if (typeof next === "number") onChange(next);
        }}
        aria-describedby={description ? `${id}-desc` : undefined}
        aria-valuetext={formatValue(value)}
      />
    </div>
  );
}
