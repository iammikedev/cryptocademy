import { PLANS, type SaasFeature } from "@/features/saas/data/plans";
import type { BillingPlan } from "@/features/saas/types/user";

/**
 * Whether a plan unlocks a gated feature. Curriculum ("learn"), the glossary, and the
 * position-size calculator are free for every plan and are never passed here.
 */
export function canAccess(plan: BillingPlan, feature: SaasFeature): boolean {
  const definition = PLANS.find((entry) => entry.id === plan);
  return definition ? definition.features.includes(feature) : false;
}

/** Cheapest plan that unlocks a feature — used to word upgrade CTAs. */
export function minimumPlanForFeature(feature: SaasFeature): BillingPlan {
  const match = PLANS.find((entry) => entry.features.includes(feature));
  return match ? match.id : "pro";
}
