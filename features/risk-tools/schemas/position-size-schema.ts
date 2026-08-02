import { z } from "zod";

import { TRADE_SIDES } from "@/features/risk-tools/utils/position-size";

export const positionSizeSchema = z.object({
  side: z.enum(TRADE_SIDES),
  equity: z.coerce.number().positive("Equity must be greater than 0"),
  riskPercent: z.coerce.number().min(0.1, "Minimum 0.1%").max(100, "Max 100%"),
  entry: z.coerce.number().positive("Entry must be greater than 0"),
  stop: z.coerce.number().positive("Stop must be greater than 0"),
});

export type PositionSizeFormValues = z.infer<typeof positionSizeSchema>;
