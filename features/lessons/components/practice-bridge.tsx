import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SimulatedBadge } from "@/shared/components/simulated-badge";
import type { PracticeBridgeStep } from "@/shared/content/lesson-schema";

export function PracticeBridge({ step }: { step: PracticeBridgeStep }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-2">
        <div>
          <CardTitle className="text-base">{step.title}</CardTitle>
          <CardDescription>{step.description}</CardDescription>
        </div>
        <SimulatedBadge />
      </CardHeader>
      <CardContent>
        <Button asChild size="sm">
          <Link href={`/practice/simulator?scenario=${encodeURIComponent(step.scenarioId)}`}>
            Try it in the simulator
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
