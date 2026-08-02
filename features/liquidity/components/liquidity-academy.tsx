"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { useLiquidityProgressStore } from "../stores/progress-store";
import { ChapterSidebar } from "./chapter-sidebar";
import { ChapterStage } from "./chapter-stage";
import { StickyChapterNav } from "./sticky-chapter-nav";

const MODULE_THEME: CSSProperties = {
  ["--lq-amber" as string]: "#FACC15",
  ["--lq-blue" as string]: "#60A5FA",
  ["--lq-green" as string]: "#4ADE80",
};

/**
 * Liquidity Academy shell — sidebar + interactive chapter stage + sticky nav.
 */
export function LiquidityAcademy() {
  const touchVisit = useLiquidityProgressStore((s) => s.touchVisit);
  const currentChapterId = useLiquidityProgressStore((s) => s.currentChapterId);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useReducedMotion();
  const isOverview = currentChapterId === "overview";

  useEffect(() => {
    touchVisit();
  }, [touchVisit]);

  return (
    <div
      className="min-h-[calc(100vh-4rem)] rounded-2xl bg-[#05070B] text-white"
      style={MODULE_THEME}
    >
      {isOverview ? (
        <main className="min-w-0 p-1 sm:p-2">
          <ChapterStage />
        </main>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[minmax(240px,25%)_minmax(0,75%)]">
          <ChapterSidebar className="hidden max-h-[calc(100vh-5rem)] lg:sticky lg:top-4 lg:flex" />

          <main className="relative min-w-0 rounded-2xl border border-white/5 bg-[#10151C]/60 p-3 sm:p-4">
            <ChapterStage />
            <StickyChapterNav onOpenMenu={() => setMenuOpen(true)} />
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
              aria-label="Close chapter menu"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={reduced ? false : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={reduced ? undefined : { x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className={cn("absolute inset-y-0 left-0 w-[min(88vw,320px)] p-3")}
            >
              <ChapterSidebar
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
