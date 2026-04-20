import { templateManifestSchema } from "./manifest.js";

export function validateTemplateManifest(input: unknown) {
  return templateManifestSchema.safeParse(input);
}
