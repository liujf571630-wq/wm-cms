import { validateTemplateManifest } from "@wm/template-sdk/validate-manifest";

export function importTemplate(manifest: unknown) {
  const result = validateTemplateManifest(manifest);

  if (!result.success) {
    throw new Error("Invalid template manifest");
  }

  return {
    key: result.data.key,
    version: result.data.version,
    status: "installed" as const
  };
}
