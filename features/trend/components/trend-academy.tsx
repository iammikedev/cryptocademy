"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { useTrendStore } from "../stores/trend-store";
import { LessonSidebar } from "./lesson-sidebar";
import { LessonStage } from "./lesson-stage";
import { LessonFooter } from "./ui/lesson-footer";

const MODULE_THEME: CSSProperties = {
  ["--tr-accent" as string]: "#2DD4BF",
};

/**
 * Trend Module shell — sticky sidebar, scrollable stage, sticky lesson nav.
 */
export function TrendAcademy() {
  const touchVisit = useTrendStore((s) => s.touchVisit);
  const currentLessonId = useTrendStore((s) => s.currentLessonId);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useReducedMotion();
  const isIntro = currentLessonId === "introduction";

  useEffect(() => {
    touchVisit();
  }, [touchVisit]);

  return (
    <div
      className="min-h-[calc(100vh-4rem)] rounded-2xl bg-[#05070B] text-white"
      style={MODULE_THEME}
    >
      {isIntro ? (
        <main className="min-w-0 p-1 sm:p-2">
          <LessonStage />
        </main>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[minmax(240px,25%)_minmax(0,75%)]">
          <LessonSidebar className="hidden max-h-[calc(100vh-5rem)] lg:sticky lg:top-4 lg:flex" />

          <main className="relative min-w-0 rounded-2xl border border-white/5 bg-[#10151C]/60 p-3 sm:p-4">
            <LessonStage />
            <LessonFooter onOpenMenu={() => setMenuOpen(true)} />
          </main>
        </div>
      )}

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/60"
              aria-label="Close lesson menu"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={reduced ? false : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={reduced ? undefined : { x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className={cn("absolute inset-y-0 left-0 w-[min(88vw,320px)] p-3")}
            >
              <LessonSidebar
                className="h-full"
                onNavigate={() => setMenuOpen(false)}
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
