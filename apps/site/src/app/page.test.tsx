import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import HomePage from "./page";

describe("site home page", () => {
  it("renders the scaffold heading and description", async () => {
    const page = await HomePage({
      searchParams: Promise.resolve({ siteId: "demo" })
    });
    const html = renderToStaticMarkup(page);

    expect(html).toContain("WM CMS Preview");
    expect(html).toContain(
      "Site runtime preview is ready for the first multisite flow."
    );
    expect(html).toContain("Previewing site: demo");
  });
});
