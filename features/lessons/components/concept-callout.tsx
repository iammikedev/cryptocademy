import { BookOpen } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ConceptStep } from "@/shared/content/lesson-schema";

export function ConceptCallout({ step }: { step: ConceptStep }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2">
        <BookOpen className="size-5 text-primary" aria-hidden="true" />
        <CardTitle className="text-base">{step.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
      </CardContent>
    </Card>
  );
}
