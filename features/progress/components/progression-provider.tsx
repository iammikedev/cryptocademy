"use client";

import type { ReactNode } from "react";

import { GamificationOnboarding } from "@/features/progress/components/gamification-onboarding";
import { LevelUpModal } from "@/features/progress/components/level-up-modal";
import { ProgressionToasts } from "@/features/progress/components/progression-toasts";
import { useProgressionEvents } from "@/features/progress/hooks/use-progression-events";

/**
 * Mounts progression side-effects: daily login, toasts, onboarding, and level-up modal.
 * Sound placeholder — pass `playLevelUpSound` when audio assets are ready.
 */
export function ProgressionProvider({
  children,
  playLevelUpSound,
}: {
  children?: ReactNode;
  playLevelUpSound?: () => void;
}) {
  useProgressionEvents();

  return (
    <>
      {children}
      <GamificationOnboarding />
      <ProgressionToasts />
      <LevelUpModal playSound={playLevelUpSound} />
    </>
  );
}
