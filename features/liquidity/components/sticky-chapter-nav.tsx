"use client";

import { ChevronLeft, ChevronRight, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { useChapter } from "../hooks/use-chapter";

interface StickyChapterNavProps {
  onOpenMenu?: () => void;
  className?: string;
}

export function StickyChapterNav({ onOpenMenu, className }: StickyChapterNavProps) {
  const { chapter, next, prev, goNext, goPrev, completionPercent } = useChapter();

  return (
    <div
      className={cn(
        "sticky bottom-0 z-20 -mx-3 border-t border-white/5 bg-[#0B1017]/92 px-3 py-3 backdrop-blur-xl sm:-mx-4 sm:px-4",
        "supports-[backdrop-filter]:bg-[#0B1017]/75",
        className,
      )}
    >
      <div className="mb-2 h-1 overflow-hidden rounded-full bg-white/5 lg:hidden">
        <div
          className="h-full rounded-full bg-[#4ADE80] transition-[width] duration-300"
          style={{ width: `${completionPercent}%` }}
        />
      </div>
      <div className="flex items-center justify-between gap-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="rounded-xl text-white/70 lg:hidden"
          onClick={onOpenMenu}
          aria-label="Open chapter menu"
        >
          <Menu className="size-4" />
          Chapters
        </Button>

        <div className="ml-auto flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="rounded-xl bg-white/5 text-white hover:bg-white/10"
            disabled={!prev}
            onClick={goPrev}
            aria-label="Previous chapter"
          >
            <ChevronLeft className="size-4" />
            <span className="hidden sm:inline">Back</span>
          </Button>
          <div className="hidden text-center text-xs text-white/45 sm:block">
            {chapter.number === 0 ? "Overview" : `Ch. ${chapter.number}`} · {chapter.shortTitle}
          </div>
          <Button
            type="button"
            size="sm"
            className="rounded-xl bg-[#FACC15] text-[#05070B] hover:bg-[#FACC15]/90"
            disabled={!next}
            onClick={goNext}
            aria-label="Next chapter"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
