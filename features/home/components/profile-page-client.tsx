"use client";

import {
  DailyMissionsCard,
  ProfileCard,
  ProgressionDashboard,
  WeeklyMissionsCard,
} from "@/features/progress";
import { useAuthStore } from "@/features/saas";

export function ProfilePageClient() {
  const displayName = useAuthStore((state) => state.user?.displayName ?? null);

  return (
    <div className="flex flex-col gap-6">
      <ProfileCard displayName={displayName} />
      <ProgressionDashboard />
      <div className="grid gap-4 lg:grid-cols-2">
        <DailyMissionsCard />
        <WeeklyMissionsCard />
      </div>
    </div>
  );
}
