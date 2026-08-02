"use client";

import { Badge } from "@/components/ui/badge";
import type { CmsDocument } from "@/features/cms/types/cms-document";
import { cn } from "@/lib/utils";

interface CmsListProps {
  documents: CmsDocument[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

function formatUpdatedAt(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

/** Document picker for the CMS workspace — selection drives `CmsEditor`. */
export function CmsList({ documents, selectedId, onSelect }: CmsListProps) {
  return (
    <div className="flex flex-col gap-2">
      {documents.map((document) => (
        <button
          key={document.id}
          type="button"
          onClick={() => onSelect(document.id)}
          className={cn(
            "flex flex-col gap-1 rounded-md border border-input px-3 py-2 text-left transition-colors hover:border-primary/60",
            selectedId === document.id && "border-primary bg-primary/10",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-sm font-medium text-foreground">{document.title}</span>
            <Badge variant={document.status === "published" ? "success" : "outline"}>{document.status}</Badge>
          </div>
          <span className="text-xs text-muted-foreground">Updated {formatUpdatedAt(document.updatedAt)}</span>
        </button>
      ))}
    </div>
  );
}
