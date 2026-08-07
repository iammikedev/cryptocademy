"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

export interface SettingsRadioOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
}

interface SettingsRadioProps<T extends string = string> {
  id: string;
  label: string;
  description?: string;
  value: T;
  onChange: (value: T) => void;
  options: SettingsRadioOption<T>[];
  highlightQuery?: string;
  className?: string;
  columns?: 2 | 3 | 4;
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

export function SettingsRadio<T extends string = string>({
  id,
  label,
  description,
  value,
  onChange,
  options,
  highlightQuery,
  className,
  columns = 3,
}: SettingsRadioProps<T>) {
  const reduced = useReducedMotion();
  const groupId = `${id}-group`;

  return (
    <fieldset className={cn("space-y-3 rounded-xl px-1 py-3", className)}>
      <div className="space-y-0.5">
        <legend id={groupId} className="text-sm font-medium">
          <HighlightText text={label} query={highlightQuery} />
        </legend>
        {description ? (
          <p id={`${id}-desc`} className="text-sm text-muted-foreground text-pretty">
            <HighlightText text={description} query={highlightQuery} />
          </p>
        ) : null}
      </div>
      <div
        role="radiogroup"
        aria-labelledby={groupId}
        aria-describedby={description ? `${id}-desc` : undefined}
        className={cn(
          "grid gap-2",
          columns === 2 && "grid-cols-2",
          columns === 3 && "grid-cols-1 sm:grid-cols-3",
          columns === 4 && "grid-cols-2 sm:grid-cols-4",
        )}
      >
        {options.map((option) => {
          const selected = option.value === value;
          const optionId = `${id}-${option.value}`;
          return (
            <label
              key={option.value}
              htmlFor={optionId}
              className={cn(
                "relative cursor-pointer rounded-xl border px-3 py-2.5 text-sm transition-colors",
                "focus-within:ring-2 focus-within:ring-ring",
                selected
                  ? "border-accent/50 bg-accent/10 text-foreground"
                  : "border-border/60 bg-background/40 text-muted-foreground hover:bg-muted/40 hover:text-foreground",
              )}
            >
              <input
                id={optionId}
                type="radio"
                name={id}
                value={option.value}
                checked={selected}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              {selected && !reduced ? (
                <motion.span
                  layoutId={`${id}-indicator`}
                  className="pointer-events-none absolute inset-0 rounded-xl border border-accent/40"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              <span className="relative font-medium">{option.label}</span>
              {option.description ? (
                <span className="relative mt-0.5 block text-xs opacity-80">{option.description}</span>
              ) : null}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
