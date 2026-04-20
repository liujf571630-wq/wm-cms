import type { RenderPageInput } from "@wm/template-runtime";

type SiteSnapshot = {
  site: {
    host: string;
    locale: string;
  };
} & RenderPageInput<"b2b-classic">;

export async function loadSiteSnapshot(
  host: string,
  slug: string[]
): Promise<SiteSnapshot> {
  return {
    site: { host, locale: "en" },
    templateKey: "b2b-classic" as const,
    page: {
      slug,
      blocks: [{ type: "hero", config: { title: "WM CMS Preview" } }]
    }
  };
}
