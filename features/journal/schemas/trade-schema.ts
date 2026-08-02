import { z } from "zod";

import {
  TRADE_DIRECTIONS,
  TRADE_EMOTIONS,
  TRADE_GRADES,
  TRADE_MISTAKES,
  TRADE_SETUPS,
  TRADE_TIMEFRAMES,
} from "@/features/journal/types/trade";

export const tradeScreenshotSchema = z.object({
  id: z.string(),
  url: z.string().min(1),
  caption: z.string().optional(),
  kind: z.enum(["before", "after", "annotation"]),
});

export const tradeFormSchema = z
  .object({
    coin: z.string().trim().min(1, "Coin is required").max(20),
    direction: z.enum(TRADE_DIRECTIONS),
    date: z.string().min(1, "Date is required"),
    timeframe: z.enum(TRADE_TIMEFRAMES),
    entryPrice: z.coerce.number().positive("Entry must be positive"),
    exitPrice: z.coerce.number().positive("Exit must be positive"),
    stopLoss: z.coerce.number().positive("Stop loss must be positive"),
    takeProfit: z.coerce.number().positive("Take profit must be positive"),
    positionSize: z.coerce.number().positive("Position size must be positive"),
    riskPercent: z.coerce.number().min(0.01).max(100),
    fees: z.coerce.number().min(0),
    fundingFees: z.coerce.number(),
    emotionBefore: z.enum(TRADE_EMOTIONS),
    emotionAfter: z.enum(TRADE_EMOTIONS),
    confidence: z.coerce.number().min(1).max(10),
    setup: z.enum(TRADE_SETUPS),
    tags: z.array(z.string()),
    mistakes: z.array(z.enum(TRADE_MISTAKES)),
    notes: z.string().max(4000),
    lessons: z.string().max(4000),
    grade: z.enum(TRADE_GRADES),
    screenshots: z.array(tradeScreenshotSchema),
    favorite: z.boolean(),
    pinned: z.boolean(),
    durationMinutes: z.coerce.number().min(0).max(60 * 24 * 30),
  })
  .superRefine((values, ctx) => {
    if (values.direction === "Long" && values.stopLoss >= values.entryPrice) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Long stop must be below entry",
        path: ["stopLoss"],
      });
    }
    if (values.direction === "Short" && values.stopLoss <= values.entryPrice) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Short stop must be above entry",
        path: ["stopLoss"],
      });
    }
  });

export type TradeFormValues = z.infer<typeof tradeFormSchema>;
