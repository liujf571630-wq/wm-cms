import { describe, expect, it } from "vitest";

import { buildSnapshot } from "./build-snapshot";

describe("buildSnapshot", () => {
  it("creates locale snapshot payload with seo and hreflang", () => {
    const snapshot = buildSnapshot({
      site: { slug: "demo", defaultLocale: "en", activeLocales: ["en", "de"] },
      locale: "de",
      page: { slug: "/", seo: { title: "Home" }, blocks: [] }
    });

    expect(snapshot.locale).toBe("de");
    expect(snapshot.hreflang.de).toContain("/de");
    expect(snapshot.hreflang.en).toBe("https://demo.example.com/");
  });
});
