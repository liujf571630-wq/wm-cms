import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import LeadsPage from "./page";

describe("site leads page", () => {
  it("renders the site id and crm summary copy", async () => {
    const page = await LeadsPage({
      params: Promise.resolve({ siteId: "demo-site" })
    });
    const html = renderToStaticMarkup(page);

    expect(html).toContain("Leads");
    expect(html).toContain("demo-site");
    expect(html).toContain(
      "Track inquiry submissions, follow-ups, and quotes."
    );
  });
});
