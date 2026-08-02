"use client";

import { X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GlassCard } from "@/features/journal/components/glass-card";
import type { TradeFilters, TradeGrade, TradeSetup } from "@/features/journal/types/trade";
import { TRADE_DIRECTIONS, TRADE_GRADES, TRADE_SETUPS } from "@/features/journal/types/trade";

interface FiltersProps {
  filters: TradeFilters;
  coins: string[];
  onChange: (patch: Partial<TradeFilters>) => void;
  onReset: () => void;
}

function toggleInList<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export function Filters({ filters, coins, onChange, onReset }: FiltersProps) {
  return (
    <GlassCard hover={false} className="space-y-4 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium">Filters</p>
        <Button type="button" variant="ghost" size="sm" onClick={onReset}>
          <X className="size-3.5" aria-hidden="true" />
          Reset
        </Button>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <div className="space-y-1.5">
          <Label htmlFor="filter-from">From</Label>
          <Input
            id="filter-from"
            type="date"
            value={filters.dateFrom ?? ""}
            onChange={(event) => onChange({ dateFrom: event.target.value || null })}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="filter-to">To</Label>
          <Input
            id="filter-to"
            type="date"
            value={filters.dateTo ?? ""}
            onChange={(event) => onChange({ dateTo: event.target.value || null })}
          />
        </div>
        <div className="space-y-1.5">
          <Label>Outcome</Label>
          <Select
            value={filters.outcome}
            onValueChange={(value) =>
              onChange({ outcome: value as TradeFilters["outcome"] })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Outcome" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="win">Winners</SelectItem>
              <SelectItem value="loss">Losers</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="filter-min-rr">Min RR</Label>
          <Input
            id="filter-min-rr"
            type="number"
            step="0.1"
            value={filters.minRr ?? ""}
            onChange={(event) =>
              onChange({ minRr: event.target.value ? Number(event.target.value) : null })
            }
          />
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs text-muted-foreground">Direction</p>
        <div className="flex flex-wrap gap-1.5">
          {TRADE_DIRECTIONS.map((direction) => {
            const active = filters.directions.includes(direction);
            return (
              <button
                key={direction}
                type="button"
                onClick={() => onChange({ directions: toggleInList(filters.directions, direction) })}
              >
                <Badge variant={active ? (direction === "Long" ? "long" : "short") : "outline"}>
                  {direction}
                </Badge>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs text-muted-foreground">Coin</p>
        <div className="flex flex-wrap gap-1.5">
          {coins.map((coin) => {
            const active = filters.coins.includes(coin);
            return (
              <button
                key={coin}
                type="button"
                onClick={() => onChange({ coins: toggleInList(filters.coins, coin) })}
              >
                <Badge variant={active ? "secondary" : "outline"}>{coin}</Badge>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs text-muted-foreground">Setup</p>
        <div className="flex flex-wrap gap-1.5">
          {TRADE_SETUPS.map((setup: TradeSetup) => {
            const active = filters.setups.includes(setup);
            return (
              <button
                key={setup}
                type="button"
                onClick={() => onChange({ setups: toggleInList(filters.setups, setup) })}
              >
                <Badge variant={active ? "info" : "outline"}>{setup}</Badge>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs text-muted-foreground">Grade</p>
        <div className="flex flex-wrap gap-1.5">
          {TRADE_GRADES.map((grade: TradeGrade) => {
            const active = filters.grades.includes(grade);
            return (
              <button
                key={grade}
                type="button"
                onClick={() => onChange({ grades: toggleInList(filters.grades, grade) })}
              >
                <Badge variant={active ? "warning" : "outline"}>{grade}</Badge>
              </button>
            );
          })}
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-muted-foreground">
        <input
          type="checkbox"
          checked={filters.favoritesOnly}
          onChange={(event) => onChange({ favoritesOnly: event.target.checked })}
          className="rounded border-border"
        />
        Favorites only
      </label>
    </GlassCard>
  );
}
