"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SCENARIO_SKILL_CATEGORIES, SIMULATOR_SCENARIOS } from "@/features/simulator/utils/scenarios";
import type { ScenarioSkillCategory } from "@/features/simulator/types/scenario";

type CategoryFilter = ScenarioSkillCategory | "all";

/**
 * Filterable scenario browser — supersedes the flat `ScenarioPicker` grid by
 * letting traders drill into scenarios that target a specific skill (entries,
 * risk, psychology, structure) instead of scanning the full list.
 */
export function ScenarioLibrary() {
  const [category, setCategory] = useState<CategoryFilter>("all");

  const scenarios = useMemo(() => {
    if (category === "all") return SIMULATOR_SCENARIOS;
    return SIMULATOR_SCENARIOS.filter((scenario) => scenario.skillCategory === category);
  }, [category]);

  return (
    <div className="flex flex-col gap-4">
      <Tabs value={category} onValueChange={(value) => setCategory(value as CategoryFilter)}>
        <TabsList className="flex-wrap">
          <TabsTrigger value="all">All skills</TabsTrigger>
          {SCENARIO_SKILL_CATEGORIES.map(({ value, label }) => (
            <TabsTrigger key={value} value={value}>
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {scenarios.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-muted-foreground">
            No scenarios in this category yet.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((scenario) => (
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
                  <Badge variant="outline" className="capitalize">
                    {scenario.skillCategory}
                  </Badge>
                  <Badge variant="outline">Max risk {scenario.maxRiskPercent}%</Badge>
                  <Badge variant="outline">Daily limit {scenario.maxDailyLossPercent}%</Badge>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
