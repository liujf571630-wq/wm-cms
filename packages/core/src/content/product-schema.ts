import { z } from "zod";

const productSpecSchema = z
  .object({
    label: z.string(),
    value: z.string()
  })
  .strict();

export const productSchema = z
  .object({
    sku: z.string().optional(),
    name: z.string(),
    summary: z.string(),
    specs: z.array(productSpecSchema),
    assets: z.array(z.string()).default([])
  })
  .strict();

export type Product = z.infer<typeof productSchema>;
