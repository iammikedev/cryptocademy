import type { BadgeDefinition, BadgeId } from "@/features/progress/types/badge";

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: "first-sim-trade",
    title: "First Simulated Trade",
    description: "Opened and closed your first trade in the simulator.",
    icon: "Rocket",
  },
  {
    id: "process-score-80",
    title: "Process Pro",
    description: "Scored 80 or higher process score on a simulated trade.",
    icon: "ShieldCheck",
  },
  {
    id: "journal-first",
    title: "First Reflection",
    description: "Saved your first journal entry.",
    icon: "NotebookPen",
  },
];

export function getBadgeDefinition(id: BadgeId): BadgeDefinition | undefined {
  return BADGE_DEFINITIONS.find((badge) => badge.id === id);
}
