"use client";

import { BookOpen, Check, ChevronRight, NotebookPen } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

import { STRUCTURE_GLOSSARY, type GlossaryKey } from "../data/glossary";
import { useLesson } from "../hooks/use-lesson";
import type { StructureLessonDef } from "../types/lesson";

interface ProgressSidebarProps {
  className?: string;
  notes?: string;
  onNotesChange?: (value: string) => void;
}

export function ProgressSidebar({ className, notes = "", onNotesChange }: ProgressSidebarProps) {
  const { lesson, lessons, next, completionPercent, isComplete, goTo, goNext } = useLesson();
  const reduced = useReducedMotion();

  const glossaryKeys = (lesson.glossaryKeys ?? []) as GlossaryKey[];

  return (
    <aside
      className={cn(
        "flex h-full flex-col gap-4 overflow-y-auto rounded-2xl border border-white/5 bg-[#10151C]/90 p-4 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl",
        className,
      )}
      aria-label="Lesson progress"
    >
      <div>
        <p className="text-[11px] font-medium tracking-[0.08em] text-[#60A5FA]/80 uppercase">
          Module 01
        </p>
        <h2 className="mt-1 text-lg font-semibold tracking-tight text-white">Market Structure</h2>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5">
          <motion.div
            className="h-full rounded-full bg-[#4ADE80]"
            initial={false}
            animate={{ width: `${completionPercent}%` }}
            transition={reduced ? { duration: 0 } : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <p className="mt-1.5 text-xs text-white/45">{completionPercent}% complete</p>
      </div>

      <div className="rounded-2xl border border-white/5 bg-[#141A22]/80 p-3">
        <p className="text-[11px] text-white/40 uppercase tracking-wide">Current</p>
        <p className="mt-1 text-sm font-medium text-white">
          {lesson.number === 0 ? "Intro" : `Lesson ${lesson.number}`} · {lesson.title}
        </p>
        <p className="mt-1 text-xs text-white/50">{lesson.subtitle}</p>
      </div>

      <nav className="flex flex-col gap-1" aria-label="Module lessons">
        {lessons.map((item) => (
          <LessonNavItem
            key={item.id}
            item={item}
            active={item.id === lesson.id}
            done={isComplete(item.id)}
            onSelect={() => goTo(item)}
          />
        ))}
      </nav>

      {next ? (
        <Button
          type="button"
          variant="secondary"
          className="w-full justify-between rounded-2xl bg-white/5 text-white hover:bg-white/10"
          onClick={goNext}
        >
          Next: {next.title}
          <ChevronRight className="size-4" />
        </Button>
      ) : null}

      <div className="mt-auto flex flex-col gap-3 border-t border-white/5 pt-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-white/60">
            <NotebookPen className="size-3.5" aria-hidden />
            Notes
          </div>
          <textarea
            value={notes}
            onChange={(e) => onNotesChange?.(e.target.value)}
            placeholder="Jot swing observations…"
            className="min-h-20 w-full resize-none rounded-2xl border border-white/5 bg-[#141A22] p-3 text-xs text-white/80 outline-none placeholder:text-white/25 focus-visible:ring-2 focus-visible:ring-[#60A5FA]/40"
            aria-label="Lesson notes"
          />
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-white/60">
            <BookOpen className="size-3.5" aria-hidden />
            Glossary
          </div>
          <AnimatePresence mode="popLayout">
            <ul className="flex flex-col gap-2">
              {glossaryKeys.map((key) => {
                const entry = STRUCTURE_GLOSSARY[key];
                if (!entry) return null;
                return (
                  <motion.li
                    key={key}
                    layout={!reduced}
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-white/5 bg-[#141A22]/70 p-2.5"
                  >
                    <p className="text-xs font-medium text-[#60A5FA]">{entry.term}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-white/50">{entry.definition}</p>
                  </motion.li>
                );
              })}
            </ul>
          </AnimatePresence>
        </div>
      </div>
    </aside>
  );
}

function LessonNavItem({
  item,
  active,
  done,
  onSelect,
}: {
  item: StructureLessonDef;
  active: boolean;
  done: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={active ? "true" : undefined}
      className={cn(
        "flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-colors",
        active ? "bg-[#60A5FA]/15 text-white" : "text-white/55 hover:bg-white/5 hover:text-white/80",
      )}
    >
      <span
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-md text-[10px] font-semibold",
          done ? "bg-[#4ADE80]/20 text-[#4ADE80]" : "bg-white/5 text-white/40",
        )}
        aria-hidden
      >
        {done ? <Check className="size-3" /> : item.number === 0 ? "•" : item.number}
      </span>
      <span className="truncate">{item.title}</span>
    </button>
  );
}
