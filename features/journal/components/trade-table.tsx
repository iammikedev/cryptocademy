"use client";

import { useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table";
import { ArrowUpDown, Columns3, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/features/journal/components/glass-card";
import { formatPrice, formatRr, formatUsd } from "@/features/journal/lib/format";
import type { Trade, TradeGrade } from "@/features/journal/types/trade";
import { TRADE_GRADES } from "@/features/journal/types/trade";
import { cn } from "@/lib/utils";

interface TradeTableProps {
  trades: Trade[];
  selectedIds: string[];
  onSelectIds: (ids: string[]) => void;
  onOpenTrade: (id: string) => void;
  onDeleteSelected: () => void;
  onBulkGrade: (grade: TradeGrade) => void;
}

export function TradeTable({
  trades,
  selectedIds,
  onSelectIds,
  onOpenTrade,
  onDeleteSelected,
  onBulkGrade,
}: TradeTableProps) {
  const [sorting, setSorting] = useState<SortingState>([{ id: "date", desc: true }]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [globalFilter, setGlobalFilter] = useState("");

  const columns = useMemo<ColumnDef<Trade>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(Boolean(value))}
            aria-label="Select all"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(Boolean(value))}
            aria-label="Select row"
            onClick={(event) => event.stopPropagation()}
          />
        ),
        enableSorting: false,
        enableHiding: false,
        size: 36,
      },
      {
        accessorKey: "date",
        header: ({ column }) => (
          <button
            type="button"
            className="inline-flex items-center gap-1"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Date <ArrowUpDown className="size-3" />
          </button>
        ),
        cell: ({ row }) => row.original.date,
      },
      {
        accessorKey: "coin",
        header: "Coin",
        cell: ({ row }) => <span className="font-medium">{row.original.coin}</span>,
      },
      {
        accessorKey: "direction",
        header: "Side",
        cell: ({ row }) => (
          <Badge variant={row.original.direction === "Long" ? "long" : "short"}>
            {row.original.direction}
          </Badge>
        ),
      },
      {
        accessorKey: "setup",
        header: "Setup",
      },
      {
        accessorKey: "grade",
        header: "Grade",
      },
      {
        accessorKey: "entryPrice",
        header: "Entry",
        cell: ({ row }) => (
          <span className="tabular-nums">{formatPrice(row.original.entryPrice)}</span>
        ),
      },
      {
        accessorKey: "exitPrice",
        header: "Exit",
        cell: ({ row }) => (
          <span className="tabular-nums">{formatPrice(row.original.exitPrice)}</span>
        ),
      },
      {
        accessorKey: "rewardRiskRatio",
        header: "RR",
        cell: ({ row }) => (
          <span className="tabular-nums">{formatRr(row.original.rewardRiskRatio)}</span>
        ),
      },
      {
        accessorKey: "netPnL",
        header: ({ column }) => (
          <button
            type="button"
            className="inline-flex items-center gap-1"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Net PnL <ArrowUpDown className="size-3" />
          </button>
        ),
        cell: ({ row }) => (
          <span
            className={cn(
              "font-medium tabular-nums",
              row.original.netPnL >= 0 ? "text-[var(--badge-profit)]" : "text-[var(--badge-loss)]",
            )}
          >
            {formatUsd(row.original.netPnL, { signed: true })}
          </span>
        ),
      },
      {
        accessorKey: "emotionBefore",
        header: "Emotion",
      },
    ],
    [],
  );

  const table = useReactTable({
    data: trades,
    columns,
    state: {
      sorting,
      columnVisibility,
      globalFilter,
      rowSelection: Object.fromEntries(selectedIds.map((id) => [id, true])),
    },
    getRowId: (row) => row.id,
    enableRowSelection: true,
    onRowSelectionChange: (updater) => {
      const current = Object.fromEntries(selectedIds.map((id) => [id, true]));
      const next = typeof updater === "function" ? updater(current) : updater;
      onSelectIds(Object.keys(next).filter((key) => next[key]));
    },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 25 } },
  });

  const rows = table.getRowModel().rows;

  return (
    <GlassCard hover={false} className="space-y-4 p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <h3 className="text-sm font-medium">Trade book</h3>
          <p className="text-xs text-muted-foreground">
            {trades.length} trades · search, sort, bulk actions
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Input
            value={globalFilter}
            onChange={(event) => setGlobalFilter(event.target.value)}
            placeholder="Filter table…"
            className="h-9 w-48"
          />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button type="button" variant="outline" size="sm">
                <Columns3 className="size-4" />
                Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) => column.toggleVisibility(Boolean(value))}
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
          {selectedIds.length > 0 ? (
            <>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button type="button" variant="outline" size="sm">
                    Bulk grade
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {TRADE_GRADES.map((grade) => (
                    <DropdownMenuItem key={grade} onSelect={() => onBulkGrade(grade)}>
                      Grade {grade}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <Button type="button" variant="destructive" size="sm" onClick={onDeleteSelected}>
                <Trash2 className="size-4" />
                Delete ({selectedIds.length})
              </Button>
            </>
          ) : null}
        </div>
      </div>

      <div className="max-h-[560px] overflow-auto rounded-xl border border-white/8">
        <table className="w-full min-w-[960px] border-collapse text-sm">
          <thead className="sticky top-0 z-10 bg-[oklch(0.18_0.02_255_/0.95)] backdrop-blur">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="border-b border-white/8">
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-3 py-2.5 text-left text-xs font-medium tracking-wide text-muted-foreground uppercase"
                    style={{ width: header.getSize() }}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.id}
                className="cursor-pointer border-b border-white/5 hover:bg-white/[0.03]"
                onClick={() => onOpenTrade(row.original.id)}
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-3 py-2.5 align-middle">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 ? (
          <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
            No trades match this filter.
          </div>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <p>
          Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount() || 1}
        </p>
        <div className="flex gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}
