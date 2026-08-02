"use client";

import { Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PLANS } from "@/features/saas/data/plans";
import { useAuthStore } from "@/features/saas/stores/auth-store";
import type { BillingPlan } from "@/features/saas/types/user";
import { cn } from "@/lib/utils";

const PLAN_ORDER: Record<BillingPlan, number> = { free: 0, practice: 1, pro: 2 };

/** Plan cards with mock "Upgrade" buttons — calls `setPlan` directly instead of a real checkout. */
export function BillingPlans() {
  const user = useAuthStore((state) => state.user);
  const setPlan = useAuthStore((state) => state.setPlan);

  return (
    <div className="flex flex-col gap-4">
      {!user ? (
        <p className="text-sm text-muted-foreground">
          Sign in on the account page to choose a plan — billing is a local mock checkout for this
          education scaffold.
        </p>
      ) : null}

      <div className="grid gap-4 md:grid-cols-3">
        {PLANS.map((plan) => {
          const isCurrent = user?.plan === plan.id;
          const isDowngrade = user ? PLAN_ORDER[plan.id] < PLAN_ORDER[user.plan] : false;

          return (
            <Card key={plan.id} className={cn(isCurrent && "border-primary")}>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base">{plan.name}</CardTitle>
                  {isCurrent ? <Badge>Current</Badge> : null}
                </div>
                <CardDescription>{plan.tagline}</CardDescription>
                <p className="pt-1 text-2xl font-semibold text-foreground">{plan.price}</p>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2">
                  {plan.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  type="button"
                  variant={isCurrent ? "outline" : "default"}
                  className="w-full"
                  disabled={!user || isCurrent}
                  onClick={() => setPlan(plan.id)}
                >
                  {isCurrent ? "Current plan" : isDowngrade ? `Switch to ${plan.name}` : `Upgrade to ${plan.name}`}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
