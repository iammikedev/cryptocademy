import type { LeaderboardBoard, LeaderboardCategory } from "@/features/progress/types/leaderboard";
import { LEADERBOARD_CATEGORY_META } from "@/features/progress/types/leaderboard";

const NAMES = [
  "Aria Chen",
  "Noah Okonkwo",
  "Mira Solis",
  "Jonah Reed",
  "Elena Voss",
  "Kai Nakamura",
  "Sofia Bergman",
  "Leo Moreau",
  "Priya Shah",
  "Owen Blake",
  "You",
] as const;

function seeded(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) / 4294967295;
}

function buildEntries(
  category: LeaderboardCategory,
  currentValue: number,
): LeaderboardBoard["entries"] {
  const metaSeed = `lb:${category}`;
  const peers = NAMES.filter((name) => name !== "You").map((name, index) => {
    const r = seeded(`${metaSeed}:${name}`);
    const base =
      category === "quiz-accuracy" || category === "replay-accuracy"
        ? 55 + r * 40
        : category === "discipline-score"
          ? 40 + r * 55
          : category === "learning-streak"
            ? 3 + r * 60
            : 5 + r * 80;
    return {
      id: `peer-${index}`,
      displayName: name,
      avatarSeed: name,
      rank: 0,
      value: Math.round(base),
      level: 2 + Math.floor(r * 8),
      levelTitle: ["Student", "Apprentice", "Trader", "Professional", "Elite"][Math.floor(r * 5)] ?? "Trader",
      isCurrentUser: false as const,
    };
  });

  const you = {
    id: "current-user",
    displayName: "You",
    avatarSeed: "you",
    rank: 0,
    value: Math.round(currentValue),
    level: 1,
    levelTitle: "Beginner",
    isCurrentUser: true as const,
  };

  const sorted = [...peers, you].sort((a, b) => b.value - a.value);
  return sorted.map((entry, index) => ({ ...entry, rank: index + 1 }));
}

export function buildLeaderboards(values: Record<LeaderboardCategory, number>): LeaderboardBoard[] {
  return (Object.keys(LEADERBOARD_CATEGORY_META) as LeaderboardCategory[]).map((category) => {
    const meta = LEADERBOARD_CATEGORY_META[category];
    return {
      category,
      label: meta.label,
      description: meta.description,
      unit: meta.unit,
      entries: buildEntries(category, values[category]),
    };
  });
}
