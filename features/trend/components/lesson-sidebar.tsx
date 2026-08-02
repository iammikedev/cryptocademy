"use client";

import { Check, ChevronRight, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { useLesson } from "../hooks/use-lesson";
import type { LessonDef } from "../types";
import { LessonHeader } from "./ui/lesson-header";
import { ProgressTracker } from "./ui/progress-tracker";

interface LessonSidebarProps {
  className?: string;
  onNavigate?: () => void;
}

export function LessonSidebar({ className, onNavigate }: LessonSidebarProps) {
  const {
    lesson,
    lessons,
    next,
    completionPercent,
    estimatedRemaining,
    isComplete,
    goTo,
    goNext,
  } = useLesson();
  const reduced = useReducedMotion();

  return (
    <aside
      className={cn(
        "flex h-full flex-col gap-4 overflow-y-auto rounded-2xl border border-white/5 bg-[#10151C]/90 p-4 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl",
        className,
      )}
      aria-label="Trend module lessons"
    >
      <div>
        <div className="flex items-center gap-2">
          <TrendingUp className="size-4 text-[var(--tr-accent)]" aria-hidden />
          <p className="text-[11px] font-medium tracking-[0.08em] text-[var(--tr-accent)]/85 uppercase">
            Module
          </p>
        </div>
        <h2 className="mt-1 text-lg font-semibold tracking-tight text-white">Trend</h2>
        <ProgressTracker percent={completionPercent} className="mt-3" />
        <p className="mt-2 text-[11px] text-white/35">
          ~{estimatedRemaining} min remaining
        </p>
      </div>

      <LessonHeader
        title={lesson.title}
        shortTitle={lesson.shortTitle}
        minutes={lesson.minutes}
        completionPercent={completionPercent}
      />

      <nav className="flex flex-col gap-1" aria-label="Lesson list">
        {lessons.map((item) => (
          <LessonNavItem
            key={item.id}
            item={item}
            active={item.id === lesson.id}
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

function LessonNavItem({
  item,
  active,
  done,
  onSelect,
  reduced,
}: {
  item: LessonDef;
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
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tr-accent)]/40",
        active
          ? "bg-[var(--tr-accent)]/12 text-white"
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
              ? "bg-[var(--tr-accent)]/20 text-[var(--tr-accent)]"
              : "bg-white/5 text-white/40",
        )}
      >
        {done ? <Check className="size-3.5" aria-hidden /> : item.number}
      </span>
      <span className="min-w-0 flex-1 truncate">{item.shortTitle}</span>
    </motion.button>
  );
}
