"use client";

import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/features/saas/stores/auth-store";

/** Small signed-in plan indicator for the top bar — renders nothing when signed out. */
export function PlanBadge() {
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const user = useAuthStore((state) => state.user);

  if (!hasHydrated || !user) return null;

  return (
    <Link href="/settings/billing">
      <Badge variant={user.plan === "pro" ? "default" : "outline"} className="capitalize">
        {user.plan}
      </Badge>
    </Link>
  );
}
