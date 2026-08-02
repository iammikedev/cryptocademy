"use client";

import { cn } from "@/lib/utils";
import { useAnnotations } from "../hooks/use-annotations";
import { Button } from "@/components/ui/button";

/** Annotation visibility + live list (geometry is canvas-drawn). */
export function AnnotationOverlay({ className }: { className?: string }) {
  const { annotations, showAnnotations, toggleAnnotations, selectedId, select } = useAnnotations();

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Annotations
        </p>
        <Button
          type="button"
          size="sm"
          variant={showAnnotations ? "secondary" : "ghost"}
          aria-pressed={showAnnotations}
          onClick={toggleAnnotations}
          className="h-7"
        >
          {showAnnotations ? "Visible" : "Hidden"}
        </Button>
      </div>
      <ul className="max-h-32 space-y-1 overflow-y-auto text-xs">
        {annotations.length === 0 && (
          <li className="text-muted-foreground">No active annotations</li>
        )}
        {annotations.map((annotation) => (
          <li key={annotation.id}>
            <button
              type="button"
              className={cn(
                "w-full rounded-md px-2 py-1 text-left hover:bg-muted",
                selectedId === annotation.id && "bg-muted",
              )}
              onClick={() => select(annotation.id)}
            >
              <span className="font-medium capitalize">{annotation.kind.replace(/-/g, " ")}</span>
              {annotation.label ? (
                <span className="text-muted-foreground"> — {annotation.label}</span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
