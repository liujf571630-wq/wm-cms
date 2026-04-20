import { z } from "zod";
import { blockSchema } from "./block-schema.js";

const tokenValueSchema = z.string().min(1);

export const siteTypeSchema = z.enum([
  "b2b_brand",
  "brand_site",
  "b2c"
]);

export const pageTypeSchema = z.enum([
  "home",
  "about",
  "contact",
  "landing",
  "product_detail"
]);

export const themeTokensSchema = z.object({
  colors: z.record(z.string(), tokenValueSchema).optional(),
  typography: z.record(z.string(), tokenValueSchema).optional(),
  spacing: z.record(z.string(), tokenValueSchema).optional()
}).strict();

export const templateManifestSchema = z.object({
  key: z.string(),
  version: z.string(),
  siteTypes: z.array(siteTypeSchema),
  pageTypes: z.array(pageTypeSchema),
  blocks: z.array(blockSchema),
  themeTokens: themeTokensSchema.optional()
}).strict();

export type SiteType = z.infer<typeof siteTypeSchema>;
export type PageType = z.infer<typeof pageTypeSchema>;
export type ThemeTokens = z.infer<typeof themeTokensSchema>;
export type TemplateManifest = z.infer<typeof templateManifestSchema>;
