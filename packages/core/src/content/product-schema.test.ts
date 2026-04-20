import { describe, expect, it } from "vitest";

import { productSchema } from "./product-schema";

describe("productSchema", () => {
  it("applies an empty assets array by default", () => {
    const product = productSchema.parse({
      name: "Widget",
      summary: "A compact widget",
      specs: [{ label: "Material", value: "Steel" }]
    });

    expect(product.assets).toEqual([]);
  });

  it("rejects unknown fields", () => {
    expect(() =>
      productSchema.parse({
        name: "Widget",
        summary: "A compact widget",
        specs: [{ label: "Material", value: "Steel" }],
        extra: true
      })
    ).toThrow();
  });
});
