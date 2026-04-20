import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import TemplateImportPage from "./page";

describe("template import page", () => {
  it("renders the import overview and checklist", () => {
    const html = renderToStaticMarkup(<TemplateImportPage />);

    expect(html).toContain("Template import");
    expect(html).toContain("Import overview");
    expect(html).toContain("Upload a validated template manifest package.");
  });
});
