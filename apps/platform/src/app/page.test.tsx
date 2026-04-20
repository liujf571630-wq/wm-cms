import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import HomePage from "./page";

describe("platform home page", () => {
  it("renders the scaffold heading and description", () => {
    const html = renderToStaticMarkup(<HomePage />);

    expect(html).toContain("WM CMS Platform");
    expect(html).toContain("Platform app scaffold is ready.");
  });
});
