export { productSchema } from "./content/product-schema.js";
export { createPageDraft } from "./pages/page-service.js";
export { importTemplate } from "./templates/import-template.js";
export { createTemplateSwitchPlan } from "./templates/switch-template.js";
export {
  blockInstanceSchema,
  pageBlockTypeSchema,
  pageDraftOutputSchema,
  pageDraftSchema,
  pageDraftStatusSchema,
  pageTypeSchema
} from "./pages/page-schema.js";

export type { Product } from "./content/product-schema.js";
export type {
  BlockInstance,
  PageBlockType,
  PageDraft,
  PageDraftInput
} from "./pages/page-schema.js";
export type {
  PageDraftStatus,
  PageType
} from "./pages/page-schema.js";
