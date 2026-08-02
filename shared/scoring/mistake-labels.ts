import type { MistakeTag } from "@/shared/scoring/types";

export interface MistakeLabel {
  label: string;
  description: string;
}

export const MISTAKE_TAG_LABELS: Record<MistakeTag, MistakeLabel> = {
  "no-stop": {
    label: "No stop placed",
    description: "Position opened with no invalidation level — risk was undefined.",
  },
  oversized: {
    label: "Oversized risk",
    description: "Risk on this trade exceeded the scenario's max risk per trade.",
  },
  "moved-stop-away": {
    label: "Moved stop away",
    description: "Stop was widened after entry instead of respecting the original invalidation.",
  },
  "fomo-entry": {
    label: "FOMO entry",
    description: "Entry chased a move already in progress without a plan.",
  },
  "revenge-reentry": {
    label: "Revenge re-entry",
    description: "Re-entered immediately after a loss without a fresh setup.",
  },
  "ignored-daily-limit": {
    label: "Ignored daily limit",
    description: "Attempted to keep trading after the scenario's daily loss limit was hit.",
  },
  "no-invalidation": {
    label: "No invalidation plan",
    description: "Trade was opened without a complete plan (bias, invalidation, and risk).",
  },
};
