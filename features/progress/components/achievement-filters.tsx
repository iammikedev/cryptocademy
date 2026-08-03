"use client";

import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { AchievementFilterState } from "@/features/progress/types/progress";

interface AchievementFiltersProps {
  filters: AchievementFilterState;
  onChange: (next: AchievementFilterState) => void;
}

const CATEGORIES = [
  "all",
  "learning",
  "simulation",
  "journal",
  "risk-management",
  "psychology",
  "consistency",
  "discipline",
  "profitability",
  "exploration",
  "secret",
] as const;

export function AchievementFilters({ filters, onChange }: AchievementFiltersProps) {
  return (
    <div className="grid gap-3 rounded-xl border border-white/8 bg-card/60 p-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
        <Label htmlFor="achievement-search">Search</Label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="achievement-search"
            value={filters.query}
            onChange={(event) => onChange({ ...filters, query: event.target.value })}
            placeholder="Search achievements"
            className="pl-8"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>Category</Label>
        <Select
          value={filters.category}
          onValueChange={(value) =>
            onChange({ ...filters, category: value as AchievementFilterState["category"] })
          }
        >
          <SelectTrigger aria-label="Filter by category">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((category) => (
              <SelectItem key={category} value={category}>
                {category === "all" ? "All categories" : category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label>Status</Label>
        <Select
          value={filters.status}
          onValueChange={(value) =>
            onChange({ ...filters, status: value as AchievementFilterState["status"] })
          }
        >
          <SelectTrigger aria-label="Filter by status">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="unlocked">Unlocked</SelectItem>
            <SelectItem value="in-progress">In progress</SelectItem>
            <SelectItem value="locked">Locked</SelectItem>
            <SelectItem value="secret">Secret</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label>Difficulty</Label>
        <Select
          value={filters.difficulty}
          onValueChange={(value) =>
            onChange({ ...filters, difficulty: value as AchievementFilterState["difficulty"] })
          }
        >
          <SelectTrigger aria-label="Filter by difficulty">
            <SelectValue placeholder="Difficulty" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="bronze">Bronze</SelectItem>
            <SelectItem value="silver">Silver</SelectItem>
            <SelectItem value="gold">Gold</SelectItem>
            <SelectItem value="platinum">Platinum</SelectItem>
            <SelectItem value="secret">Secret</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
