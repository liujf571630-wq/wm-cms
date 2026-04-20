import { describe, expect, it } from "vitest";
import { validateTemplateManifest } from "./validate-manifest";

describe("validateTemplateManifest", () => {
  it("accepts a valid b2b template manifest", () => {
    const result = validateTemplateManifest({
      key: "b2b-classic",
      version: "1.0.0",
      siteTypes: ["b2b_brand"],
      pageTypes: ["home", "about", "product_detail"],
      blocks: [{ type: "hero", schema: { title: "string" } }]
    });

    expect(result.success).toBe(true);
  });

  it("rejects unknown keys on blocks and manifest", () => {
    const result = validateTemplateManifest({
      key: "b2b-classic",
      version: "1.0.0",
      siteTypes: ["b2b_brand"],
      pageTypes: ["home"],
      blocks: [
        {
          type: "hero",
          schema: { title: "string" },
          extra: true
        }
      ],
      extra: "nope"
    });

    expect(result.success).toBe(false);
  });

  it("rejects unsupported field types", () => {
    const result = validateTemplateManifest({
      key: "b2b-classic",
      version: "1.0.0",
      siteTypes: ["b2b_brand"],
      pageTypes: ["home"],
      blocks: [{ type: "hero", schema: { title: "markdown" } }]
    });

    expect(result.success).toBe(false);
  });

  it("rejects unsupported site types", () => {
    const result = validateTemplateManifest({
      key: "b2b-classic",
      version: "1.0.0",
      siteTypes: ["b2b_brnad"],
      pageTypes: ["home"],
      blocks: [{ type: "hero", schema: { title: "string" } }]
    });

    expect(result.success).toBe(false);
  });

  it("rejects unsupported page types", () => {
    const result = validateTemplateManifest({
      key: "b2b-classic",
      version: "1.0.0",
      siteTypes: ["b2b_brand"],
      pageTypes: ["prodcut_detail"],
      blocks: [{ type: "hero", schema: { title: "string" } }]
    });

    expect(result.success).toBe(false);
  });

  it("rejects unsupported block types", () => {
    const result = validateTemplateManifest({
      key: "b2b-classic",
      version: "1.0.0",
      siteTypes: ["b2b_brand"],
      pageTypes: ["home"],
      blocks: [{ type: "heroo", schema: { title: "string" } }]
    });

    expect(result.success).toBe(false);
  });

  it("accepts semantic theme tokens with constrained categories", () => {
    const result = validateTemplateManifest({
      key: "b2b-classic",
      version: "1.0.0",
      siteTypes: ["b2b_brand"],
      pageTypes: ["home"],
      blocks: [{ type: "hero", schema: { title: "string" } }],
      themeTokens: {
        colors: {
          primary: "#0f172a",
          accent: "#22c55e"
        },
        typography: {
          headingFont: "Geist",
          bodyFont: "Geist"
        },
        spacing: {
          sectionGap: "4rem"
        }
      }
    });

    expect(result.success).toBe(true);
  });

  it("rejects unknown theme token groups", () => {
    const result = validateTemplateManifest({
      key: "b2b-classic",
      version: "1.0.0",
      siteTypes: ["b2b_brand"],
      pageTypes: ["home"],
      blocks: [{ type: "hero", schema: { title: "string" } }],
      themeTokens: {
        animations: {
          fast: "150ms"
        }
      }
    });

    expect(result.success).toBe(false);
  });
});
