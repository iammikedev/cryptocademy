"use client";

import { useEffect } from "react";

import { useProgressStore } from "@/features/progress/stores/progress-store";

export function useMissions() {
  const dailyMissions = useProgressStore((state) => state.dailyMissions);
  const weeklyMissions = useProgressStore((state) => state.weeklyMissions);
  const monthlyMissions = useProgressStore((state) => state.monthlyMissions);
  const claimMission = useProgressStore((state) => state.claimMission);
  const refreshMissions = useProgressStore((state) => state.refreshMissions);
  const hasHydrated = useProgressStore((state) => state.hasHydrated);

  useEffect(() => {
    if (hasHydrated) {
      refreshMissions();
    }
  }, [hasHydrated, refreshMissions]);

  return {
    dailyMissions,
    weeklyMissions,
    monthlyMissions,
    claimMission,
    refreshMissions,
  };
}
