import { z } from "zod";

export const fieldTypeSchema = z.enum([
  "string",
  "text",
  "rich_text",
  "image",
  "url",
  "boolean"
]);

export const blockTypeSchema = z.enum([
  "hero",
  "intro",
  "stats",
  "featured_products",
  "faq",
  "contact_form",
  "rich_text",
  "cta"
]);

export const blockSchema = z.object({
  type: blockTypeSchema,
  schema: z.record(z.string(), fieldTypeSchema),
  repeatable: z.boolean().default(false)
}).strict();

export type FieldType = z.infer<typeof fieldTypeSchema>;
export type BlockType = z.infer<typeof blockTypeSchema>;
export type Block = z.infer<typeof blockSchema>;
