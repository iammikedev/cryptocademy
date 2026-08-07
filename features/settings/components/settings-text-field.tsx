"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface SettingsTextFieldProps {
  id: string;
  label: string;
  description?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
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

export function SettingsTextField({
  id,
  label,
  description,
  value,
  onChange,
  placeholder,
  highlightQuery,
  className,
}: SettingsTextFieldProps) {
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
      <Input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-describedby={description ? `${id}-desc` : undefined}
        className="w-full sm:w-[220px]"
      />
    </div>
  );
}
