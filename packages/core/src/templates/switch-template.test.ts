import { describe, expect, it } from "vitest";

import { importTemplate } from "./import-template";
import { createTemplateSwitchPlan } from "./switch-template";

describe("importTemplate", () => {
  it("returns an installed summary for a valid manifest", () => {
    expect(
      importTemplate({
        key: "starter-b2b",
        version: "1.0.0",
        siteTypes: ["b2b_brand"],
        pageTypes: ["home", "about"],
        blocks: [
          {
            type: "hero",
            schema: {
              title: "string"
            },
            repeatable: false
          },
          {
            type: "cta",
            schema: {
              label: "string",
              url: "url"
            },
            repeatable: false
          }
        ]
      })
    ).toEqual({
      key: "starter-b2b",
      version: "1.0.0",
      status: "installed"
    });
  });

  it("throws a stable error for an invalid manifest", () => {
    expect(() => importTemplate({ key: "broken-template" })).toThrowError(
      new Error("Invalid template manifest")
    );
  });
});

describe("createTemplateSwitchPlan", () => {
  it("marks unsupported blocks as manual actions", () => {
    const plan = createTemplateSwitchPlan({
      currentBlocks: ["hero", "featured_products", "faq"],
      nextBlocks: ["hero", "faq"]
    });

    expect(plan.transferable).toEqual(["hero", "faq"]);
    expect(plan.manualActions).toContain("featured_products");
  });

  it("flags blocks introduced by the next template for manual follow-up", () => {
    const plan = createTemplateSwitchPlan({
      currentBlocks: ["hero"],
      nextBlocks: ["hero", "faq"]
    });

    expect(plan.transferable).toEqual(["hero"]);
    expect(plan.manualActions).toContain("faq");
  });
});
