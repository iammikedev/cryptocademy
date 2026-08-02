"use client";

import { cn } from "@/lib/utils";
import { useScenario } from "../hooks/use-scenario";
import { Button } from "@/components/ui/button";

interface ScenarioPickerProps {
  className?: string;
}

export function ScenarioPicker({ className }: ScenarioPickerProps) {
  const { scenarios, activeId, selectScenario } = useScenario();

  return (
    <div className={cn("space-y-2", className)}>
      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        Scenarios
      </p>
      <div className="flex max-h-64 flex-col gap-1 overflow-y-auto pr-1">
        {scenarios.map((scenario) => {
          const active = scenario.meta.id === activeId;
          return (
            <Button
              key={scenario.meta.id}
              type="button"
              variant={active ? "secondary" : "ghost"}
              className="h-auto justify-start px-3 py-2 text-left"
              aria-pressed={active}
              onClick={() => selectScenario(scenario.meta.id)}
            >
              <span className="block w-full">
                <span className="block text-sm font-medium">{scenario.meta.title}</span>
                <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                  {scenario.meta.description}
                </span>
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
