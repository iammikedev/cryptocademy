import type { Scenario, ScenarioProgress } from "../types/scenario";

/**
 * Scenario registry + progress helpers.
 * Scenarios are immutable lesson scripts; this engine loads and queries them.
 */
export class ScenarioEngine {
  private readonly registry = new Map<string, Scenario>();
  private activeId: string | null = null;

  register(scenario: Scenario): void {
    this.registry.set(scenario.meta.id, scenario);
  }

  registerAll(scenarios: Scenario[]): void {
    for (const scenario of scenarios) {
      this.register(scenario);
    }
  }

  get(id: string): Scenario | undefined {
    return this.registry.get(id);
  }

  list(): Scenario[] {
    return Array.from(this.registry.values());
  }

  setActive(id: string): Scenario | null {
    const scenario = this.registry.get(id);
    if (!scenario) return null;
    this.activeId = id;
    return scenario;
  }

  getActive(): Scenario | null {
    if (!this.activeId) return null;
    return this.registry.get(this.activeId) ?? null;
  }

  getActiveId(): string | null {
    return this.activeId;
  }

  computeProgress(
    scenario: Scenario,
    currentIndex: number,
    completedCheckpoints: string[],
  ): ScenarioProgress {
    const total = scenario.candles.length;
    const clampedIndex = Math.min(Math.max(currentIndex, 0), Math.max(total - 1, 0));
    const percent = total <= 1 ? 1 : clampedIndex / (total - 1);

    return {
      scenarioId: scenario.meta.id,
      currentIndex: clampedIndex,
      totalCandles: total,
      completedCheckpoints,
      percentComplete: percent,
      isComplete: total > 0 && clampedIndex >= total - 1,
    };
  }

  clear(): void {
    this.registry.clear();
    this.activeId = null;
  }
}
