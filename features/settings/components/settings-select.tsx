"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface SettingsSelectOption {
  value: string;
  label: string;
}

interface SettingsSelectProps {
  id: string;
  label: string;
  description?: string;
  value: string;
  onChange: (value: string) => void;
  options: SettingsSelectOption[];
  highlightQuery?: string;
  className?: string;
  placeholder?: string;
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

export function SettingsSelect({
  id,
  label,
  description,
  value,
  onChange,
  options,
  highlightQuery,
  className,
  placeholder = "Select…",
}: SettingsSelectProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-xl px-1 py-3 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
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
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          id={id}
          aria-describedby={description ? `${id}-desc` : undefined}
          className="w-full sm:w-[220px]"
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
