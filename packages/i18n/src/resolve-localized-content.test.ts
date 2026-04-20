import { describe, expect, it } from "vitest";

import { resolveLocalizedContent } from "./resolve-localized-content";

describe("resolveLocalizedContent", () => {
  it("merges base content with locale overrides", () => {
    const content = resolveLocalizedContent(
      { title: "Hello", summary: "Base" },
      { title: "Hallo" }
    );

    expect(content).toEqual({ title: "Hallo", summary: "Base" });
  });

  it("replaces nested objects as a shallow merge", () => {
    const baseContent: {
      title: string;
      seo: {
        title: string;
        description?: string;
      };
    } = {
      title: "Hello",
      seo: {
        title: "Base title",
        description: "Base description"
      }
    };

    const content = resolveLocalizedContent(
      baseContent,
      {
        seo: {
          title: "German title"
        }
      }
    );

    expect(content).toEqual({
      title: "Hello",
      seo: {
        title: "German title"
      }
    });
  });
});
