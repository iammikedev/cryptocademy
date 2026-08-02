"use client";

import { useEffect, useState, type CSSProperties } from "react";

import { MODULE_01_LESSONS } from "../data/lessons";
import { useModuleProgressStore } from "../stores/progress-store";
import { LessonStage } from "./lesson-stage";
import { ProgressSidebar } from "./progress-sidebar";

const MODULE_THEME: CSSProperties = {
  ["--ms-green" as string]: "#4ADE80",
  ["--ms-red" as string]: "#F87171",
  ["--ms-blue" as string]: "#60A5FA",
  ["--ms-yellow" as string]: "#FACC15",
  ["--ms-purple" as string]: "#A78BFA",
};

/**
 * Module 01 shell — 25% progress sidebar + 75% interactive lesson stage.
 */
export function MarketStructureAcademy() {
  const touchVisit = useModuleProgressStore((s) => s.touchVisit);
  const setCurrentLesson = useModuleProgressStore((s) => s.setCurrentLesson);
  const currentLessonId = useModuleProgressStore((s) => s.currentLessonId);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    touchVisit();
  }, [touchVisit]);

  function handleIntroStart() {
    const first = MODULE_01_LESSONS.find((l) => l.number === 1) ?? MODULE_01_LESSONS[1];
    if (first) setCurrentLesson(first.id);
  }

  const isIntro = currentLessonId === MODULE_01_LESSONS[0]?.id;

  return (
    <div
      className="min-h-[calc(100vh-4rem)] rounded-2xl bg-[#05070B] text-white"
      style={MODULE_THEME}
    >
      {isIntro ? (
        <LessonStage onIntroStart={handleIntroStart} />
      ) : (
        <div className="grid gap-4 lg:grid-cols-[minmax(240px,25%)_minmax(0,75%)]">
          <ProgressSidebar
            className="max-h-[calc(100vh-5rem)] lg:sticky lg:top-4"
            notes={notes}
            onNotesChange={setNotes}
          />
          <main className="min-w-0 rounded-2xl border border-white/5 bg-[#10151C]/60 p-3 sm:p-4">
            <LessonStage onIntroStart={handleIntroStart} />
          </main>
        </div>
      )}
    </div>
  );
}
