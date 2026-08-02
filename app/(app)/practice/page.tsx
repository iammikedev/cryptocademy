import Link from "next/link";
import { History, LineChart } from "lucide-react";

import { PageHeader } from "@/components/layout";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SimulatedBadge } from "@/shared/components/simulated-badge";

export default function PracticeHubPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Practice"
        description="Apply lessons in a simulated environment. No real orders, funds, or execution are involved."
        actions={<SimulatedBadge />}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/practice/simulator">
          <Card className="h-full transition-colors hover:border-primary/60">
            <CardHeader>
              <LineChart className="size-5 text-primary" aria-hidden="true" />
              <CardTitle className="text-base">Simulator</CardTitle>
              <CardDescription>
                Trade seeded scenarios, get a process score, and review your mistakes.
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/practice/replay">
          <Card className="h-full transition-colors hover:border-primary/60">
            <CardHeader>
              <History className="size-5 text-primary" aria-hidden="true" />
              <CardTitle className="text-base">Replay</CardTitle>
              <CardDescription>Step through historical simulated sessions candle by candle.</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </div>
  );
}
