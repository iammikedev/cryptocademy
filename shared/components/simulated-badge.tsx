import { FlaskConical } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SimulatedBadgeProps {
  className?: string;
  label?: string;
}

/**
 * Marks any figure, position, or fill as simulated — never a live trading result.
 */
export function SimulatedBadge({ className, label = "Simulated" }: SimulatedBadgeProps) {
  return (
    <Badge variant="outline" className={cn("gap-1 border-dashed text-muted-foreground", className)}>
      <FlaskConical aria-hidden="true" />
      {label}
    </Badge>
  );
}
