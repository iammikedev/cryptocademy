import { create } from "zustand";
import { persist } from "zustand/middleware";

import { SEED_DOCUMENTS } from "@/features/cms/data/seed-documents";
import type { CmsDocument, CmsDocumentDraft } from "@/features/cms/types/cms-document";

let documentIdCounter = 0;
function nextDocumentId(): string {
  documentIdCounter += 1;
  return `cms-doc-${Date.now()}-${documentIdCounter}`;
}

function slugify(title: string): string {
  return (
    title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "") || "untitled"
  );
}

interface CmsState {
  documents: CmsDocument[];
}

interface CmsActions {
  createDocument: (draft: CmsDocumentDraft) => CmsDocument;
  updateDocument: (id: string, patch: Partial<Omit<CmsDocument, "id">>) => void;
  deleteDocument: (id: string) => void;
}

export type CmsStore = CmsState & CmsActions;

export const useCmsStore = create<CmsStore>()(
  persist(
    (set, get) => ({
      documents: SEED_DOCUMENTS,

      createDocument: (draft) => {
        const document: CmsDocument = {
          id: draft.id ?? nextDocumentId(),
          slug: draft.slug || slugify(draft.title),
          title: draft.title,
          bodyMarkdown: draft.bodyMarkdown,
          status: draft.status,
          updatedAt: new Date().toISOString(),
        };
        set({ documents: [document, ...get().documents] });
        return document;
      },

      updateDocument: (id, patch) => {
        set({
          documents: get().documents.map((document) =>
            document.id === id
              ? { ...document, ...patch, updatedAt: new Date().toISOString() }
              : document,
          ),
        });
      },

      deleteDocument: (id) => {
        set({ documents: get().documents.filter((document) => document.id !== id) });
      },
    }),
    { name: "cfa-cms" },
  ),
);
