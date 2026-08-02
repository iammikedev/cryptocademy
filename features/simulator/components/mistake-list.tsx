import { CircleAlert } from "lucide-react";

import { MISTAKE_TAG_LABELS, type MistakeTag } from "@/shared/scoring";

interface MistakeListProps {
  mistakes: MistakeTag[];
  emptyMessage?: string;
}

export function MistakeList({ mistakes, emptyMessage = "No process mistakes flagged. Clean execution." }: MistakeListProps) {
  if (mistakes.length === 0) {
    return <p className="text-sm text-muted-foreground">{emptyMessage}</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {mistakes.map((tag) => {
        const meta = MISTAKE_TAG_LABELS[tag];
        return (
          <li key={tag} className="flex items-start gap-2 rounded-md border border-border bg-muted/40 px-3 py-2">
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-[var(--chart-vwap)]" aria-hidden="true" />
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-foreground">{meta.label}</span>
              <span className="text-xs text-muted-foreground">{meta.description}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
