"use client";

import { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { ImagePlus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { tradeFormSchema, type TradeFormValues } from "@/features/journal/schemas/trade-schema";
import {
  calculateGrossPnL,
  calculateNetPnL,
  calculatePositionSizeFromRisk,
  calculateRewardRiskRatio,
} from "@/features/journal/lib/trade-math";
import { formatRr, formatUsd } from "@/features/journal/lib/format";
import type { Trade, TradeDraft, TradeScreenshot } from "@/features/journal/types/trade";
import {
  TRADE_DIRECTIONS,
  TRADE_EMOTIONS,
  TRADE_GRADES,
  TRADE_MISTAKES,
  TRADE_SETUPS,
  TRADE_TIMEFRAMES,
} from "@/features/journal/types/trade";
import { cn } from "@/lib/utils";

const DEFAULT_VALUES: TradeFormValues = {
  coin: "BTC",
  direction: "Long",
  date: new Date().toISOString().slice(0, 10),
  timeframe: "15m",
  entryPrice: 0,
  exitPrice: 0,
  stopLoss: 0,
  takeProfit: 0,
  positionSize: 0,
  riskPercent: 1,
  fees: 0,
  fundingFees: 0,
  emotionBefore: "Patience",
  emotionAfter: "Confidence",
  confidence: 7,
  setup: "Trend Pullback",
  tags: [],
  mistakes: [],
  notes: "",
  lessons: "",
  grade: "B",
  screenshots: [],
  favorite: false,
  pinned: false,
  durationMinutes: 30,
};

interface TradeFormProps {
  open: boolean;
  trade?: Trade | null;
  onClose: () => void;
  onSubmit: (draft: TradeDraft) => void;
}

function tradeToFormValues(trade: Trade): TradeFormValues {
  return {
    coin: trade.coin,
    direction: trade.direction,
    date: trade.date,
    timeframe: trade.timeframe,
    entryPrice: trade.entryPrice,
    exitPrice: trade.exitPrice,
    stopLoss: trade.stopLoss,
    takeProfit: trade.takeProfit,
    positionSize: trade.positionSize,
    riskPercent: trade.riskPercent,
    fees: trade.fees,
    fundingFees: trade.fundingFees,
    emotionBefore: trade.emotionBefore,
    emotionAfter: trade.emotionAfter,
    confidence: trade.confidence,
    setup: trade.setup,
    tags: trade.tags,
    mistakes: trade.mistakes,
    notes: trade.notes,
    lessons: trade.lessons,
    grade: trade.grade,
    screenshots: trade.screenshots,
    favorite: trade.favorite,
    pinned: trade.pinned,
    durationMinutes: trade.durationMinutes,
  };
}

export function TradeForm({ open, trade, onClose, onSubmit }: TradeFormProps) {
  const [tagInput, setTagInput] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const form = useForm<TradeFormValues>({
    resolver: zodResolver(tradeFormSchema),
    defaultValues: DEFAULT_VALUES,
  });

  useEffect(() => {
    if (!open) return;
    form.reset(trade ? tradeToFormValues(trade) : DEFAULT_VALUES);
    setTagInput("");
  }, [open, trade, form]);

  const watched = useWatch({ control: form.control });

  const live = useMemo(() => {
    const direction = watched.direction ?? "Long";
    const entry = Number(watched.entryPrice) || 0;
    const exit = Number(watched.exitPrice) || 0;
    const stop = Number(watched.stopLoss) || 0;
    const tp = Number(watched.takeProfit) || 0;
    const size = Number(watched.positionSize) || 0;
    const fees = Number(watched.fees) || 0;
    const funding = Number(watched.fundingFees) || 0;
    const riskPercent = Number(watched.riskPercent) || 1;

    const rr = calculateRewardRiskRatio(direction, entry, stop, tp);
    const suggestedSize = calculatePositionSizeFromRisk(10_000, riskPercent, entry, stop);
    const gross = calculateGrossPnL(direction, entry, exit, size);
    const net = calculateNetPnL(gross, fees, funding);
    const riskDollars = Math.abs(entry - stop) * size;

    return { rr, suggestedSize, gross, net, riskDollars };
  }, [watched]);

  function handleFiles(files: FileList | null) {
    if (!files) return;
    const existing = form.getValues("screenshots");
    const next: TradeScreenshot[] = [...existing];

    Array.from(files).forEach((file, index) => {
      if (!file.type.startsWith("image/")) return;
      const url = URL.createObjectURL(file);
      next.push({
        id: `local-${Date.now()}-${index}`,
        url,
        caption: file.name,
        kind: index === 0 ? "before" : "after",
      });
    });

    form.setValue("screenshots", next, { shouldDirty: true });
  }

  function submit(values: TradeFormValues) {
    const draft: TradeDraft = {
      ...values,
      coin: values.coin.toUpperCase(),
      rewardRiskRatio: live.rr,
      grossPnL: live.gross,
      netPnL: live.net,
    };
    onSubmit(draft);
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto border-white/10 bg-[oklch(0.17_0.02_255)]">
        <DialogHeader>
          <DialogTitle>{trade ? "Edit trade" : "Log trade"}</DialogTitle>
        </DialogHeader>

        <form className="space-y-6" onSubmit={form.handleSubmit(submit)}>
          <div className="grid gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4 sm:grid-cols-4">
            <div>
              <p className="text-[11px] text-muted-foreground uppercase">Live RR</p>
              <p className="text-lg font-semibold tabular-nums">{formatRr(live.rr)}</p>
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground uppercase">Gross PnL</p>
              <p className={cn("text-lg font-semibold tabular-nums", live.gross >= 0 ? "text-[var(--badge-profit)]" : "text-[var(--badge-loss)]")}>
                {formatUsd(live.gross, { signed: true })}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground uppercase">Net PnL</p>
              <p className={cn("text-lg font-semibold tabular-nums", live.net >= 0 ? "text-[var(--badge-profit)]" : "text-[var(--badge-loss)]")}>
                {formatUsd(live.net, { signed: true })}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground uppercase">Risk $</p>
              <p className="text-lg font-semibold tabular-nums">{formatUsd(live.riskDollars)}</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="coin">Coin</Label>
              <Input id="coin" {...form.register("coin")} />
              {form.formState.errors.coin ? (
                <p className="text-xs text-destructive">{form.formState.errors.coin.message}</p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <Label>Direction</Label>
              <Select
                value={form.watch("direction")}
                onValueChange={(value) =>
                  form.setValue("direction", value as TradeFormValues["direction"])
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TRADE_DIRECTIONS.map((direction) => (
                    <SelectItem key={direction} value={direction}>
                      {direction}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" {...form.register("date")} />
            </div>
            <div className="space-y-1.5">
              <Label>Timeframe</Label>
              <Select
                value={form.watch("timeframe")}
                onValueChange={(value) =>
                  form.setValue("timeframe", value as TradeFormValues["timeframe"])
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TRADE_TIMEFRAMES.map((tf) => (
                    <SelectItem key={tf} value={tf}>
                      {tf}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {(
              [
                ["entryPrice", "Entry"],
                ["exitPrice", "Exit"],
                ["stopLoss", "Stop loss"],
                ["takeProfit", "Take profit"],
                ["positionSize", "Position size"],
                ["riskPercent", "Risk %"],
                ["fees", "Fees"],
                ["fundingFees", "Funding"],
                ["durationMinutes", "Duration (min)"],
              ] as const
            ).map(([name, label]) => (
              <div key={name} className="space-y-1.5">
                <Label htmlFor={name}>{label}</Label>
                <Input
                  id={name}
                  type="number"
                  step="any"
                  {...form.register(name)}
                />
                {form.formState.errors[name] ? (
                  <p className="text-xs text-destructive">
                    {form.formState.errors[name]?.message}
                  </p>
                ) : null}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span>Suggested size @ $10k equity:</span>
            <button
              type="button"
              className="rounded-md border border-white/10 px-2 py-1 tabular-nums hover:bg-white/5"
              onClick={() => form.setValue("positionSize", live.suggestedSize, { shouldDirty: true })}
            >
              {live.suggestedSize}
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Setup</Label>
              <Select
                value={form.watch("setup")}
                onValueChange={(value) => form.setValue("setup", value as TradeFormValues["setup"])}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TRADE_SETUPS.map((setup) => (
                    <SelectItem key={setup} value={setup}>
                      {setup}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Grade</Label>
              <Select
                value={form.watch("grade")}
                onValueChange={(value) => form.setValue("grade", value as TradeFormValues["grade"])}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TRADE_GRADES.map((grade) => (
                    <SelectItem key={grade} value={grade}>
                      {grade}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Emotion before</Label>
              <Select
                value={form.watch("emotionBefore")}
                onValueChange={(value) =>
                  form.setValue("emotionBefore", value as TradeFormValues["emotionBefore"])
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TRADE_EMOTIONS.map((emotion) => (
                    <SelectItem key={emotion} value={emotion}>
                      {emotion}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Emotion after</Label>
              <Select
                value={form.watch("emotionAfter")}
                onValueChange={(value) =>
                  form.setValue("emotionAfter", value as TradeFormValues["emotionAfter"])
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TRADE_EMOTIONS.map((emotion) => (
                    <SelectItem key={emotion} value={emotion}>
                      {emotion}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="confidence">Confidence (1–10)</Label>
              <Input id="confidence" type="number" min={1} max={10} {...form.register("confidence")} />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Mistakes</Label>
            <div className="flex flex-wrap gap-2">
              {TRADE_MISTAKES.map((mistake) => {
                const selected = form.watch("mistakes").includes(mistake);
                return (
                  <label
                    key={mistake}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs",
                      selected ? "border-rose-400/40 bg-rose-500/10" : "border-white/10",
                    )}
                  >
                    <Checkbox
                      checked={selected}
                      onCheckedChange={(checked) => {
                        const current = form.getValues("mistakes");
                        form.setValue(
                          "mistakes",
                          checked ? [...current, mistake] : current.filter((item) => item !== mistake),
                        );
                      }}
                    />
                    {mistake}
                  </label>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tags">Tags</Label>
            <div className="flex gap-2">
              <Input
                id="tags"
                value={tagInput}
                onChange={(event) => setTagInput(event.target.value)}
                placeholder="Add tag and press Enter"
                onKeyDown={(event) => {
                  if (event.key !== "Enter") return;
                  event.preventDefault();
                  const next = tagInput.trim();
                  if (!next) return;
                  const current = form.getValues("tags");
                  if (!current.includes(next)) {
                    form.setValue("tags", [...current, next]);
                  }
                  setTagInput("");
                }}
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {form.watch("tags").map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-1 text-xs"
                  onClick={() =>
                    form.setValue(
                      "tags",
                      form.getValues("tags").filter((item) => item !== tag),
                    )
                  }
                >
                  {tag}
                  <X className="size-3" />
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" rows={4} {...form.register("notes")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lessons">Lessons</Label>
              <Textarea id="lessons" rows={4} {...form.register("lessons")} />
            </div>
          </div>

          <div
            className={cn(
              "rounded-2xl border border-dashed p-6 text-center transition-colors",
              dragActive ? "border-primary bg-primary/5" : "border-white/15",
            )}
            onDragOver={(event) => {
              event.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragActive(false);
              handleFiles(event.dataTransfer.files);
            }}
          >
            <ImagePlus className="mx-auto size-6 text-muted-foreground" />
            <p className="mt-2 text-sm">Drag & drop screenshots, or browse</p>
            <label className="mt-3 inline-flex cursor-pointer">
              <input
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(event) => handleFiles(event.target.files)}
              />
              <span className="rounded-md border border-white/10 px-3 py-1.5 text-xs hover:bg-white/5">
                Upload images
              </span>
            </label>
            {form.watch("screenshots").length > 0 ? (
              <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-3">
                {form.watch("screenshots").map((shot) => (
                  <div key={shot.id} className="relative overflow-hidden rounded-lg border border-white/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={shot.url} alt={shot.caption ?? "Preview"} className="h-24 w-full object-cover" />
                    <button
                      type="button"
                      className="absolute top-1 right-1 rounded-full bg-black/70 p-1"
                      onClick={() =>
                        form.setValue(
                          "screenshots",
                          form.getValues("screenshots").filter((item) => item.id !== shot.id),
                        )
                      }
                    >
                      <X className="size-3" />
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={form.watch("favorite")}
                onCheckedChange={(checked) => form.setValue("favorite", Boolean(checked))}
              />
              Favorite
            </label>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={form.watch("pinned")}
                onCheckedChange={(checked) => form.setValue("pinned", Boolean(checked))}
              />
              Pin
            </label>
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{trade ? "Save changes" : "Create trade"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
