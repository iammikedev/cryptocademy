import type { Trade, TradeDraft } from "@/features/journal/types/trade";
import {
  TRADE_DIRECTIONS,
  TRADE_EMOTIONS,
  TRADE_GRADES,
  TRADE_MISTAKES,
  TRADE_SETUPS,
  TRADE_TIMEFRAMES,
} from "@/features/journal/types/trade";

const HEADERS = [
  "id",
  "coin",
  "direction",
  "date",
  "timeframe",
  "entryPrice",
  "exitPrice",
  "stopLoss",
  "takeProfit",
  "positionSize",
  "riskPercent",
  "rewardRiskRatio",
  "grossPnL",
  "netPnL",
  "fees",
  "fundingFees",
  "emotionBefore",
  "emotionAfter",
  "confidence",
  "setup",
  "tags",
  "mistakes",
  "notes",
  "lessons",
  "grade",
  "durationMinutes",
  "favorite",
  "pinned",
] as const;

function escapeCell(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replaceAll('"', '""')}"`;
  }
  return value;
}

export function tradesToCsv(trades: Trade[]): string {
  const rows = trades.map((trade) =>
    [
      trade.id,
      trade.coin,
      trade.direction,
      trade.date,
      trade.timeframe,
      trade.entryPrice,
      trade.exitPrice,
      trade.stopLoss,
      trade.takeProfit,
      trade.positionSize,
      trade.riskPercent,
      trade.rewardRiskRatio,
      trade.grossPnL,
      trade.netPnL,
      trade.fees,
      trade.fundingFees,
      trade.emotionBefore,
      trade.emotionAfter,
      trade.confidence,
      trade.setup,
      trade.tags.join("|"),
      trade.mistakes.join("|"),
      trade.notes,
      trade.lessons,
      trade.grade,
      trade.durationMinutes,
      trade.favorite ? "true" : "false",
      trade.pinned ? "true" : "false",
    ]
      .map((cell) => escapeCell(String(cell)))
      .join(","),
  );

  return [HEADERS.join(","), ...rows].join("\n");
}

function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i]!;
    const next = line[i + 1];
    if (char === '"' && inQuotes && next === '"') {
      current += '"';
      i += 1;
      continue;
    }
    if (char === '"') {
      inQuotes = !inQuotes;
      continue;
    }
    if (char === "," && !inQuotes) {
      cells.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  cells.push(current);
  return cells;
}

function isOneOf<T extends string>(value: string, options: readonly T[]): value is T {
  return (options as readonly string[]).includes(value);
}

export function csvToTradeDrafts(csv: string): TradeDraft[] {
  const lines = csv
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const header = parseCsvLine(lines[0]!).map((cell) => cell.trim());
  const drafts: TradeDraft[] = [];

  for (const line of lines.slice(1)) {
    const cells = parseCsvLine(line);
    const row = Object.fromEntries(header.map((key, index) => [key, cells[index] ?? ""]));

    const direction = row.direction ?? "";
    const timeframe = row.timeframe ?? "";
    const setup = row.setup ?? "";
    const grade = row.grade ?? "";
    const emotionBefore = row.emotionBefore ?? "";
    const emotionAfter = row.emotionAfter ?? "";

    if (
      !isOneOf(direction, TRADE_DIRECTIONS) ||
      !isOneOf(timeframe, TRADE_TIMEFRAMES) ||
      !isOneOf(setup, TRADE_SETUPS) ||
      !isOneOf(grade, TRADE_GRADES) ||
      !isOneOf(emotionBefore, TRADE_EMOTIONS) ||
      !isOneOf(emotionAfter, TRADE_EMOTIONS)
    ) {
      continue;
    }

    const mistakes = (row.mistakes ?? "")
      .split("|")
      .map((item) => item.trim())
      .filter((item): item is (typeof TRADE_MISTAKES)[number] => isOneOf(item, TRADE_MISTAKES));

    drafts.push({
      coin: (row.coin ?? "BTC").toUpperCase(),
      direction,
      date: row.date || new Date().toISOString().slice(0, 10),
      timeframe,
      entryPrice: Number(row.entryPrice) || 0,
      exitPrice: Number(row.exitPrice) || 0,
      stopLoss: Number(row.stopLoss) || 0,
      takeProfit: Number(row.takeProfit) || 0,
      positionSize: Number(row.positionSize) || 0,
      riskPercent: Number(row.riskPercent) || 1,
      rewardRiskRatio: Number(row.rewardRiskRatio) || 0,
      grossPnL: Number(row.grossPnL) || 0,
      netPnL: Number(row.netPnL) || 0,
      fees: Number(row.fees) || 0,
      fundingFees: Number(row.fundingFees) || 0,
      emotionBefore,
      emotionAfter,
      confidence: Number(row.confidence) || 5,
      setup,
      tags: (row.tags ?? "").split("|").map((tag) => tag.trim()).filter(Boolean),
      mistakes,
      notes: row.notes ?? "",
      lessons: row.lessons ?? "",
      grade,
      screenshots: [],
      favorite: row.favorite === "true",
      pinned: row.pinned === "true",
      durationMinutes: Number(row.durationMinutes) || 0,
    });
  }

  return drafts;
}
