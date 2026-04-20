import { z } from "zod";

export const pageBlockTypeSchema = z.enum([
  "hero",
  "intro",
  "stats",
  "featured_products",
  "faq",
  "contact_form",
  "rich_text",
  "cta"
]);

export const pageTypeSchema = z.enum([
  "home",
  "about",
  "contact",
  "landing",
  "product_detail"
]);

export const blockInstanceSchema = z
  .object({
    type: pageBlockTypeSchema,
    order: z.number(),
    config: z.record(z.string(), z.unknown())
  })
  .strict();

export const pageDraftSchema = z
  .object({
    pageType: pageTypeSchema,
    slug: z.string(),
    blocks: z.array(blockInstanceSchema)
  })
  .strict();

export const pageDraftStatusSchema = z.literal("draft");

export const pageDraftOutputSchema = pageDraftSchema
  .extend({
    status: pageDraftStatusSchema
  })
  .strict();

export type BlockInstance = z.infer<typeof blockInstanceSchema>;
export type PageDraftInput = z.infer<typeof pageDraftSchema>;
export type PageBlockType = z.infer<typeof pageBlockTypeSchema>;
export type PageDraft = z.infer<typeof pageDraftOutputSchema>;
export type PageDraftStatus = z.infer<typeof pageDraftStatusSchema>;
export type PageType = z.infer<typeof pageTypeSchema>;
