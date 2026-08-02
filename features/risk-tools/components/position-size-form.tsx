"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { TriangleAlert } from "lucide-react";
import { useForm } from "react-hook-form";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  positionSizeSchema,
  type PositionSizeFormValues,
} from "@/features/risk-tools/schemas/position-size-schema";
import { calculatePositionSize } from "@/features/risk-tools/utils/position-size";

const DEFAULT_VALUES: PositionSizeFormValues = {
  side: "long",
  equity: 10_000,
  riskPercent: 1,
  entry: 60_000,
  stop: 58_800,
};

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border pb-2 text-sm last:border-0 last:pb-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  );
}

export function PositionSizeForm() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useForm<PositionSizeFormValues>({
    resolver: zodResolver(positionSizeSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onChange",
  });

  const values = watch();
  const parsed = positionSizeSchema.safeParse(values);
  const result = parsed.success ? calculatePositionSize(parsed.data) : null;
  const riskPercentValue = Number.isFinite(values.riskPercent) ? values.riskPercent : 0;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Trade inputs</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label>Side</Label>
              <Tabs
                value={values.side}
                onValueChange={(value) =>
                  setValue("side", value as PositionSizeFormValues["side"], { shouldValidate: true })
                }
              >
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="long">Long</TabsTrigger>
                  <TabsTrigger value="short">Short</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="equity">Account equity (USDT)</Label>
              <Input
                id="equity"
                type="number"
                step="any"
                aria-invalid={!!errors.equity}
                {...register("equity", { valueAsNumber: true })}
              />
              {errors.equity ? <p className="text-xs text-destructive">{errors.equity.message}</p> : null}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="riskPercent">Risk per trade (%)</Label>
              <Input
                id="riskPercent"
                type="number"
                step="any"
                aria-invalid={!!errors.riskPercent}
                {...register("riskPercent", { valueAsNumber: true })}
              />
              {errors.riskPercent ? (
                <p className="text-xs text-destructive">{errors.riskPercent.message}</p>
              ) : null}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="entry">Entry price</Label>
                <Input
                  id="entry"
                  type="number"
                  step="any"
                  aria-invalid={!!errors.entry}
                  {...register("entry", { valueAsNumber: true })}
                />
                {errors.entry ? <p className="text-xs text-destructive">{errors.entry.message}</p> : null}
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="stop">Stop price</Label>
                <Input
                  id="stop"
                  type="number"
                  step="any"
                  aria-invalid={!!errors.stop}
                  {...register("stop", { valueAsNumber: true })}
                />
                {errors.stop ? <p className="text-xs text-destructive">{errors.stop.message}</p> : null}
              </div>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Simulated result</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {result && result.isStopValid ? (
            <>
              <ResultRow label="Risk amount" value={`$${result.riskAmount.toFixed(2)}`} />
              <ResultRow label="Stop distance" value={result.stopDistance.toFixed(2)} />
              <ResultRow label="Position size" value={`${result.positionSize.toFixed(6)} units`} />
              <ResultRow label="Notional value" value={`$${result.notionalValue.toFixed(2)}`} />
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              Enter a stop {values.side === "long" ? "below" : "above"} your entry to see results.
            </p>
          )}

          {riskPercentValue > 2 ? (
            <div className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
              <TriangleAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              <p>
                Risking more than 2% per trade is aggressive, and leverage magnifies losses just as
                fast as gains. This calculator is for simulated planning only.
              </p>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              Leverage changes margin required, not risk — risk is set by stop distance and size, not
              the leverage multiplier.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
