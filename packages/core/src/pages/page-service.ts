import {
  pageDraftOutputSchema,
  pageDraftSchema,
  type PageDraft
} from "./page-schema.js";

export function createPageDraft(input: unknown): PageDraft {
  const parsed = pageDraftSchema.parse(input);

  return pageDraftOutputSchema.parse({
    ...parsed,
    status: "draft" as const,
    blocks: [...parsed.blocks].sort((a, b) => a.order - b.order)
  });
}
