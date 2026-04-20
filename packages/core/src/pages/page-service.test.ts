import { describe, expect, it } from "vitest";

import { createPageDraft } from "./page-service";
import { pageDraftOutputSchema } from "./page-schema";

describe("createPageDraft", () => {
  it("creates a page draft with ordered blocks", () => {
    const page = createPageDraft({
      pageType: "home",
      slug: "/",
      blocks: [
        {
          type: "featured_products",
          order: 2,
          config: { categoryId: "cat_1" }
        },
        { type: "hero", order: 1, config: { title: "Hello" } }
      ]
    });

    expect(page).toEqual(
      pageDraftOutputSchema.parse({
        pageType: "home",
        slug: "/",
        status: "draft",
        blocks: [
          { type: "hero", order: 1, config: { title: "Hello" } },
          {
            type: "featured_products",
            order: 2,
            config: { categoryId: "cat_1" }
          }
        ]
      })
    );
  });

  it("sorts blocks by order when input is out of order", () => {
    const page = createPageDraft({
      pageType: "home",
      slug: "/",
      blocks: [
        {
          type: "faq",
          order: 3,
          config: { title: "Questions" }
        },
        {
          type: "featured_products",
          order: 2,
          config: { categoryId: "cat_1" }
        }
      ]
    });

    expect(page.blocks.map((block) => block.order)).toEqual([2, 3]);
  });

  it("rejects page drafts with unknown fields", () => {
    expect(() =>
      createPageDraft({
        pageType: "home",
        slug: "/",
        blocks: [{ type: "hero", order: 1, config: { title: "Hello" } }],
        status: "published"
      })
    ).toThrow();
  });

  it("rejects page drafts with missing required fields", () => {
    expect(() =>
      createPageDraft({
        pageType: "home",
        blocks: [{ type: "hero", order: 1, config: { title: "Hello" } }]
      })
    ).toThrow();
  });
});
