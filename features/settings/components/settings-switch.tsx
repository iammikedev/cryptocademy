"use client";

import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

interface SettingsSwitchProps {
  id: string;
  label: string;
  description?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  highlightQuery?: string;
  className?: string;
  disabled?: boolean;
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

export function SettingsSwitch({
  id,
  label,
  description,
  checked,
  onCheckedChange,
  highlightQuery,
  className,
  disabled,
}: SettingsSwitchProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 rounded-xl px-1 py-3 transition-colors hover:bg-muted/30",
        className,
      )}
    >
      <div className="min-w-0 space-y-0.5">
        <label htmlFor={id} className="cursor-pointer text-sm font-medium text-foreground">
          <HighlightText text={label} query={highlightQuery} />
        </label>
        {description ? (
          <p id={`${id}-desc`} className="text-sm text-muted-foreground text-pretty">
            <HighlightText text={description} query={highlightQuery} />
          </p>
        ) : null}
      </div>
      <Switch
        id={id}
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        aria-describedby={description ? `${id}-desc` : undefined}
      />
    </div>
  );
}
