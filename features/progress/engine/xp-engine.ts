import { LEVEL_DEFINITIONS } from "@/features/progress/data/level-definitions";
import type { LevelDefinition, LevelProgress } from "@/features/progress/types/level";

export function getLevelForXp(xp: number): LevelDefinition {
  let current: LevelDefinition = LEVEL_DEFINITIONS[0]!;
  for (const level of LEVEL_DEFINITIONS) {
    if (xp >= level.requiredXP) {
      current = level;
    } else {
      break;
    }
  }
  return current;
}

export function getNextLevel(level: number): LevelDefinition | null {
  return LEVEL_DEFINITIONS.find((entry) => entry.level === level + 1) ?? null;
}

export function computeLevelProgress(xp: number): LevelProgress {
  const current = getLevelForXp(xp);
  const next = getNextLevel(current.level);
  const bandStart = current.requiredXP;
  const bandEnd = next?.requiredXP ?? current.requiredXP;
  const span = Math.max(1, bandEnd - bandStart);
  const xpIntoLevel = Math.max(0, xp - bandStart);
  const xpForNextLevel = next ? bandEnd - bandStart : 0;
  const progress = next ? Math.min(1, xpIntoLevel / span) : 1;

  return {
    level: current.level,
    title: current.title,
    xp,
    xpIntoLevel,
    xpForNextLevel,
    progress,
    nextLevel: next,
    unlocks: current.unlocks,
  };
}

/** Returns levels crossed when XP moves from `fromXp` → `toXp`. */
export function detectLevelUps(fromXp: number, toXp: number): LevelDefinition[] {
  if (toXp <= fromXp) return [];
  const before = getLevelForXp(fromXp).level;
  const after = getLevelForXp(toXp).level;
  if (after <= before) return [];
  return LEVEL_DEFINITIONS.filter((entry) => entry.level > before && entry.level <= after);
}
