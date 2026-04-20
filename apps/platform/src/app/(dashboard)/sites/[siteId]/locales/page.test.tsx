import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import SiteLocalesPage from "./page";

describe("site locales page", () => {
  it("renders the site id and default locale options", async () => {
    const page = await SiteLocalesPage({
      params: Promise.resolve({ siteId: "demo-site" })
    });
    const html = renderToStaticMarkup(page);

    expect(html).toContain("demo-site");
    expect(html).toContain("English");
    expect(html).toContain("Deutsch");
  });
});
