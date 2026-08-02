/**
 * Resolve click-practice targets from structure markers within a tolerance.
 */

import type { ClickPracticeTarget, ClickTargetKind, StructureMarker } from "../types/market";

export function markersToClickTargets(
  markers: StructureMarker[],
  kinds: ClickTargetKind[],
): ClickPracticeTarget[] {
  const allow = new Set(kinds);
  return markers
    .filter((m) => allow.has(m.label as ClickTargetKind))
    .map((m) => ({
      id: m.id,
      index: m.index,
      price: m.price,
      kind: m.label as ClickTargetKind,
    }));
}

/** Index must be within ±tolerance bars of a target. */
export function hitClickTarget(
  targets: ClickPracticeTarget[],
  foundIds: Set<string>,
  index: number,
  tolerance = 1,
): ClickPracticeTarget | null {
  let best: ClickPracticeTarget | null = null;
  let bestDist = Number.POSITIVE_INFINITY;

  for (const target of targets) {
    if (foundIds.has(target.id)) continue;
    const dist = Math.abs(target.index - index);
    if (dist <= tolerance && dist < bestDist) {
      best = target;
      bestDist = dist;
    }
  }

  return best;
}
