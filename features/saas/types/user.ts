/** Billing tiers — see `features/saas/data/plans.ts` for feature entitlements per plan. */
export type BillingPlan = "free" | "practice" | "pro";

/** Mock local user profile — scaffold for a future real auth provider (e.g. Clerk). */
export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  plan: BillingPlan;
}
