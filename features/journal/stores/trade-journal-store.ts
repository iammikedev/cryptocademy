import { create } from "zustand";
import { persist } from "zustand/middleware";

import { SEED_TRADES } from "@/features/journal/lib/seed-trades";
import type {
  JournalView,
  Trade,
  TradeDraft,
  TradeFilters,
} from "@/features/journal/types/trade";
import { DEFAULT_TRADE_FILTERS } from "@/features/journal/types/trade";

let tradeIdCounter = 0;
function nextTradeId(): string {
  tradeIdCounter += 1;
  return `trade-${Date.now()}-${tradeIdCounter}`;
}

interface TradeJournalState {
  trades: Trade[];
  filters: TradeFilters;
  activeView: JournalView;
  selectedTradeId: string | null;
  selectedTradeIds: string[];
  compareTradeIds: [string | null, string | null];
  formOpen: boolean;
  editingTradeId: string | null;
  checklistOpen: boolean;
  weeklyReviewSeenKey: string | null;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
  setActiveView: (view: JournalView) => void;
  setFilters: (patch: Partial<TradeFilters>) => void;
  resetFilters: () => void;
  selectTrade: (id: string | null) => void;
  toggleTradeSelection: (id: string) => void;
  setSelectedTradeIds: (ids: string[]) => void;
  clearSelection: () => void;
  openCreateForm: () => void;
  openEditForm: (id: string) => void;
  closeForm: () => void;
  setCompareTrade: (slot: 0 | 1, id: string | null) => void;
  setChecklistOpen: (open: boolean) => void;
  markWeeklyReviewSeen: (key: string) => void;
  addTrade: (draft: TradeDraft) => Trade;
  addTrades: (drafts: TradeDraft[]) => void;
  updateTrade: (id: string, patch: Partial<Omit<Trade, "id" | "createdAt">>) => void;
  deleteTrade: (id: string) => void;
  deleteTrades: (ids: string[]) => void;
  bulkUpdateTrades: (ids: string[], patch: Partial<Pick<Trade, "grade" | "setup" | "tags" | "favorite" | "pinned">>) => void;
  toggleFavorite: (id: string) => void;
  togglePinned: (id: string) => void;
  resetToSeed: () => void;
}

export const useTradeJournalStore = create<TradeJournalState>()(
  persist(
    (set, get) => ({
      trades: SEED_TRADES,
      filters: DEFAULT_TRADE_FILTERS,
      activeView: "overview",
      selectedTradeId: null,
      selectedTradeIds: [],
      compareTradeIds: [null, null],
      formOpen: false,
      editingTradeId: null,
      checklistOpen: false,
      weeklyReviewSeenKey: null,
      hasHydrated: false,

      setHasHydrated: (value) => set({ hasHydrated: value }),

      setActiveView: (view) => set({ activeView: view }),

      setFilters: (patch) => set({ filters: { ...get().filters, ...patch } }),

      resetFilters: () => set({ filters: DEFAULT_TRADE_FILTERS }),

      selectTrade: (id) => set({ selectedTradeId: id }),

      toggleTradeSelection: (id) => {
        const current = get().selectedTradeIds;
        set({
          selectedTradeIds: current.includes(id)
            ? current.filter((item) => item !== id)
            : [...current, id],
        });
      },

      setSelectedTradeIds: (ids) => set({ selectedTradeIds: ids }),

      clearSelection: () => set({ selectedTradeIds: [] }),

      openCreateForm: () => set({ formOpen: true, editingTradeId: null }),

      openEditForm: (id) => set({ formOpen: true, editingTradeId: id }),

      closeForm: () => set({ formOpen: false, editingTradeId: null }),

      setCompareTrade: (slot, id) => {
        const next = [...get().compareTradeIds] as [string | null, string | null];
        next[slot] = id;
        set({ compareTradeIds: next });
      },

      setChecklistOpen: (open) => set({ checklistOpen: open }),

      markWeeklyReviewSeen: (key) => set({ weeklyReviewSeenKey: key }),

      addTrade: (draft) => {
        const now = new Date().toISOString();
        const trade: Trade = {
          ...draft,
          id: draft.id ?? nextTradeId(),
          createdAt: draft.createdAt ?? now,
          updatedAt: draft.updatedAt ?? now,
        };
        set({ trades: [trade, ...get().trades] });
        return trade;
      },

      addTrades: (drafts) => {
        const now = new Date().toISOString();
        const created = drafts.map((draft) => ({
          ...draft,
          id: draft.id ?? nextTradeId(),
          createdAt: draft.createdAt ?? now,
          updatedAt: draft.updatedAt ?? now,
        }));
        set({ trades: [...created, ...get().trades] });
      },

      updateTrade: (id, patch) => {
        set({
          trades: get().trades.map((trade) =>
            trade.id === id
              ? { ...trade, ...patch, updatedAt: new Date().toISOString() }
              : trade,
          ),
        });
      },

      deleteTrade: (id) => {
        set({
          trades: get().trades.filter((trade) => trade.id !== id),
          selectedTradeId: get().selectedTradeId === id ? null : get().selectedTradeId,
          selectedTradeIds: get().selectedTradeIds.filter((item) => item !== id),
        });
      },

      deleteTrades: (ids) => {
        const idSet = new Set(ids);
        const currentSelected = get().selectedTradeId;
        set({
          trades: get().trades.filter((trade) => !idSet.has(trade.id)),
          selectedTradeIds: [],
          selectedTradeId:
            currentSelected && idSet.has(currentSelected) ? null : currentSelected,
        });
      },

      bulkUpdateTrades: (ids, patch) => {
        const idSet = new Set(ids);
        const now = new Date().toISOString();
        set({
          trades: get().trades.map((trade) =>
            idSet.has(trade.id) ? { ...trade, ...patch, updatedAt: now } : trade,
          ),
        });
      },

      toggleFavorite: (id) => {
        const trade = get().trades.find((item) => item.id === id);
        if (!trade) return;
        get().updateTrade(id, { favorite: !trade.favorite });
      },

      togglePinned: (id) => {
        const trade = get().trades.find((item) => item.id === id);
        if (!trade) return;
        get().updateTrade(id, { pinned: !trade.pinned });
      },

      resetToSeed: () => set({ trades: SEED_TRADES, filters: DEFAULT_TRADE_FILTERS }),
    }),
    {
      name: "cfa-trade-journal",
      partialize: (state) => ({
        trades: state.trades,
        weeklyReviewSeenKey: state.weeklyReviewSeenKey,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
