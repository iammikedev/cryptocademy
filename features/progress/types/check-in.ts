export type CheckInPeriod = "morning" | "evening";

export interface DailyCheckInEntry {
  date: string;
  morningFocus: string | null;
  eveningReflection: string | null;
  morningXpAwarded: boolean;
  eveningXpAwarded: boolean;
}

export interface CheckInPrompt {
  period: CheckInPeriod;
  title: string;
  placeholder: string;
  xpReward: number;
}

export const CHECK_IN_PROMPTS: Record<CheckInPeriod, CheckInPrompt> = {
  morning: {
    period: "morning",
    title: "What will you focus on today?",
    placeholder: "e.g. Risk sizing, BOS identification, journal review…",
    xpReward: 15,
  },
  evening: {
    period: "evening",
    title: "What did you learn today?",
    placeholder: "Capture one insight from lessons, practice, or review…",
    xpReward: 20,
  },
};
