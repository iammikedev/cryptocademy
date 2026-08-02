import type { CmsDocument } from "@/features/cms/types/cms-document";

/**
 * Starter authoring drafts for the content-ops team — not published lesson content.
 * Pro-only CMS scaffold; see `features/cms/components/cms-workspace.tsx`.
 */
export const SEED_DOCUMENTS: CmsDocument[] = [
  {
    id: "cms-risk-primer",
    slug: "risk-management-primer",
    title: "Risk Management Primer (outline)",
    bodyMarkdown:
      "# Risk Management Primer\n\n" +
      "- Position sizing before entry, not after\n" +
      "- Max daily loss caps and why they protect the account, not the trade\n" +
      "- Leverage as a distance-to-liquidation lever, not a profit multiplier\n\n" +
      "_Draft — pending review against the Level 1-3 risk lessons before publishing._",
    status: "draft",
    updatedAt: "2026-07-20T09:00:00.000Z",
  },
  {
    id: "cms-bos-vs-choch",
    slug: "bos-vs-choch-explainer",
    title: "BOS vs. CHoCH — Learner FAQ",
    bodyMarkdown:
      "# Break of Structure vs. Change of Character\n\n" +
      "A short explainer to accompany the market-structure lessons.\n\n" +
      "1. BOS confirms continuation in the prevailing trend.\n" +
      "2. CHoCH is an early, counter-trend warning — not a reversal guarantee.\n\n" +
      "_Draft — needs a diagram before publishing._",
    status: "draft",
    updatedAt: "2026-07-22T14:30:00.000Z",
  },
  {
    id: "cms-liquidation-mechanics",
    slug: "liquidation-mechanics",
    title: "Liquidation Mechanics",
    bodyMarkdown:
      "# How Liquidation Works\n\n" +
      "Published companion reading for the Liquidation lesson (Level 1).\n\n" +
      "Covers margin erosion, maintenance requirements, and why higher leverage shortens the " +
      "distance to liquidation.",
    status: "published",
    updatedAt: "2026-06-30T11:15:00.000Z",
  },
];
