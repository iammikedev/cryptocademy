import type { BillingPlan } from "@/features/saas/types/user";

/**
 * Gated capabilities. "Learn" fundamentals (lessons, glossary, position-size calculator)
 * are always free and are intentionally not part of this union — see
 * `features/saas/utils/entitlements.ts`.
 */
export type SaasFeature = "simulator" | "replay" | "analytics" | "tutor" | "sync" | "cms";

export const FEATURE_LABELS: Record<SaasFeature, string> = {
  simulator: "Trading simulator",
  replay: "Scenario replay",
  analytics: "Performance analytics",
  tutor: "AI curriculum tutor",
  sync: "Cloud sync",
  cms: "Content manager (CMS)",
};

export interface PlanDefinition {
  id: BillingPlan;
  name: string;
  price: string;
  tagline: string;
  /** Gated features unlocked at this tier. */
  features: SaasFeature[];
  highlights: string[];
}

/** Ordered lowest → highest tier — entitlement lookups rely on this order. */
export const PLANS: PlanDefinition[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    tagline: "Learn market structure at your own pace.",
    features: [],
    highlights: [
      "Full lesson curriculum, all levels",
      "Glossary and position-size calculator",
      "XP, streaks, and badges",
    ],
  },
  {
    id: "practice",
    name: "Practice",
    price: "$9/mo",
    tagline: "Practice execution with the simulator and journal.",
    features: ["simulator", "replay"],
    highlights: [
      "Everything in Free",
      "Trading simulator with paper fills",
      "Scenario replay library",
      "Trade journal",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$29/mo",
    tagline: "Full analytics, AI tutor, and cloud sync.",
    features: ["simulator", "replay", "analytics", "tutor", "sync", "cms"],
    highlights: [
      "Everything in Practice",
      "Performance analytics dashboard",
      "AI curriculum tutor",
      "Cross-device cloud sync",
      "Content manager (CMS) authoring",
    ],
  },
];

export function getPlanDefinition(plan: BillingPlan): PlanDefinition {
  const found = PLANS.find((definition) => definition.id === plan);
  if (!found) {
    throw new Error(`Unknown billing plan: ${plan}`);
  }
  return found;
}
