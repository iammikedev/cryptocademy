export type BadgeId = "first-sim-trade" | "process-score-80" | "journal-first";

export interface BadgeDefinition {
  id: BadgeId;
  title: string;
  description: string;
  /** Lucide icon name — kept as a string so this module has no UI dependency. */
  icon: string;
}
