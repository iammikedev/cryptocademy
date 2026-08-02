"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useProgressStore } from "@/features/progress";

/**
 * Renders nothing until mounted, then nothing once onboarding is complete —
 * avoids a hydration mismatch against the persisted (client-only) store state.
 */
export function OnboardingPrompt() {
  const [mounted, setMounted] = useState(false);
  const onboardingComplete = useProgressStore((state) => state.onboardingComplete);

  useEffect(() => setMounted(true), []);

  if (!mounted || onboardingComplete) {
    return null;
  }

  return (
    <Card className="border-primary/40 bg-primary/5">
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle className="text-base">Finish setting up your academy</CardTitle>
          <CardDescription>A 60-second walkthrough tailors your path and sets expectations.</CardDescription>
        </div>
        <Button asChild size="sm">
          <Link href="/onboarding">
            Start onboarding
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </CardHeader>
    </Card>
  );
}
