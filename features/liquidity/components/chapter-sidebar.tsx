"use client";

import { Check, ChevronRight, Droplets } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { useChapter } from "../hooks/use-chapter";
import type { ChapterDef } from "../types";
import { ProgressTracker } from "./ui/progress-tracker";

interface ChapterSidebarProps {
  className?: string;
  onNavigate?: () => void;
}

export function ChapterSidebar({ className, onNavigate }: ChapterSidebarProps) {
  const { chapter, chapters, next, completionPercent, isComplete, goTo, goNext } = useChapter();
  const reduced = useReducedMotion();

  return (
    <aside
      className={cn(
        "flex h-full flex-col gap-4 overflow-y-auto rounded-2xl border border-white/5 bg-[#10151C]/90 p-4 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl",
        className,
      )}
      aria-label="Liquidity lesson chapters"
    >
      <div>
        <div className="flex items-center gap-2">
          <Droplets className="size-4 text-[#FACC15]" aria-hidden />
          <p className="text-[11px] font-medium tracking-[0.08em] text-[#FACC15]/85 uppercase">
            Module
          </p>
        </div>
        <h2 className="mt-1 text-lg font-semibold tracking-tight text-white">Liquidity</h2>
        <ProgressTracker percent={completionPercent} className="mt-3" />
      </div>

      <div className="rounded-2xl border border-white/5 bg-[#141A22]/80 p-3">
        <p className="text-[11px] tracking-wide text-white/40 uppercase">Current</p>
        <p className="mt-1 text-sm font-medium text-white">
          {chapter.number === 0 ? "Overview" : `Chapter ${chapter.number}`} · {chapter.shortTitle}
        </p>
        <p className="mt-1 text-xs text-white/50">{chapter.subtitle}</p>
      </div>

      <nav className="flex flex-col gap-1" aria-label="Chapter list">
        {chapters.map((item) => (
          <ChapterNavItem
            key={item.id}
            item={item}
            active={item.id === chapter.id}
            done={isComplete(item.id)}
            reduced={reduced}
            onSelect={() => {
              goTo(item);
              onNavigate?.();
            }}
          />
        ))}
      </nav>

      {next ? (
        <Button
          type="button"
          variant="secondary"
          className="mt-auto w-full justify-between rounded-2xl bg-white/5 text-white hover:bg-white/10"
          onClick={() => {
            goNext();
            onNavigate?.();
          }}
        >
          Next: {next.shortTitle}
          <ChevronRight className="size-4" />
        </Button>
      ) : null}
    </aside>
  );
}

function ChapterNavItem({
  item,
  active,
  done,
  onSelect,
  reduced,
}: {
  item: ChapterDef;
  active: boolean;
  done: boolean;
  onSelect: () => void;
  reduced: boolean;
}) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileHover={reduced ? undefined : { x: 2 }}
      className={cn(
        "flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-sm transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]/40",
        active
          ? "bg-[#FACC15]/12 text-white"
          : "text-white/60 hover:bg-white/[0.04] hover:text-white/90",
      )}
      aria-current={active ? "page" : undefined}
    >
      <span
        className={cn(
          "flex size-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-semibold",
          done
            ? "bg-[#4ADE80]/15 text-[#4ADE80]"
            : active
              ? "bg-[#FACC15]/20 text-[#FACC15]"
              : "bg-white/5 text-white/40",
        )}
      >
        {done ? <Check className="size-3.5" aria-hidden /> : item.number}
      </span>
      <span className="min-w-0 flex-1 truncate">{item.shortTitle}</span>
    </motion.button>
  );
}
