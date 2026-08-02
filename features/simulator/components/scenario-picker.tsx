import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { SIMULATOR_SCENARIOS } from "@/features/simulator/utils/scenarios";

export function ScenarioPicker() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SIMULATOR_SCENARIOS.map((scenario) => (
        <Link key={scenario.id} href={`/practice/simulator/${scenario.id}`} className="group">
          <Card className="h-full transition-colors group-hover:border-primary/60">
            <CardHeader>
              <CardTitle className="text-base">{scenario.title}</CardTitle>
              <CardDescription>{scenario.skillFocus}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{scenario.description}</p>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-2">
              <Badge variant="outline">Max risk {scenario.maxRiskPercent}%</Badge>
              <Badge variant="outline">Daily limit {scenario.maxDailyLossPercent}%</Badge>
            </CardFooter>
          </Card>
        </Link>
      ))}
    </div>
  );
}
