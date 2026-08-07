import { PageHeader } from "@/components/layout";
import { LeaderboardPanel } from "@/features/progress";

export default function LeaderboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Leaderboard"
        description="Process rankings only — lessons, accuracy, streaks, journaling, and discipline. Never profit."
      />
      <LeaderboardPanel />
    </div>
  );
}
