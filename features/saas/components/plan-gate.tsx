"use client";

import { Lock } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FEATURE_LABELS, getPlanDefinition, type SaasFeature } from "@/features/saas/data/plans";
import { useAuthStore } from "@/features/saas/stores/auth-store";
import { canAccess, minimumPlanForFeature } from "@/features/saas/utils/entitlements";

interface PlanGateProps {
  feature: SaasFeature;
  children: ReactNode;
}

/**
 * Soft-gates a page section behind a plan entitlement — renders `children` when the signed-in
 * user's plan unlocks `feature`, otherwise an upgrade CTA linking to billing. Free curriculum
 * content (learn, glossary, position-size) never goes through this gate.
 */
export function PlanGate({ feature, children }: PlanGateProps) {
  const plan = useAuthStore((state) => state.user?.plan ?? "free");

  if (canAccess(plan, feature)) {
    return <>{children}</>;
  }

  const requiredPlan = getPlanDefinition(minimumPlanForFeature(feature));

  return (
    <Card className="border-dashed">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Lock className="size-4 text-muted-foreground" aria-hidden="true" />
          <CardTitle className="text-base">{FEATURE_LABELS[feature]} is a {requiredPlan.name} feature</CardTitle>
        </div>
        <CardDescription>
          Upgrade to {requiredPlan.name} ({requiredPlan.price}) to unlock {FEATURE_LABELS[feature].toLowerCase()}.
          Your lesson progress, XP, and streaks stay exactly as they are.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button asChild size="sm">
          <Link href="/settings/billing">View plans</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
