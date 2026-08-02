export type CmsDocumentStatus = "draft" | "published";

/** Authoring record for a curriculum-adjacent document — not the lesson content itself. */
export interface CmsDocument {
  id: string;
  slug: string;
  title: string;
  bodyMarkdown: string;
  status: CmsDocumentStatus;
  updatedAt: string;
}

export type CmsDocumentDraft = Omit<CmsDocument, "id" | "updatedAt"> & Partial<Pick<CmsDocument, "id">>;
