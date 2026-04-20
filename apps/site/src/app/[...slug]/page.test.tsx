import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { loadSiteSnapshot } = vi.hoisted(() => ({
  loadSiteSnapshot: vi.fn()
}));

vi.mock("next/headers", () => ({
  headers: vi.fn(async () => new Headers([["x-forwarded-host", "preview.example.com"]]))
}));

vi.mock("../../lib/load-site-snapshot", () => ({
  loadSiteSnapshot
}));

import SiteRuntimePage from "./page";

describe("site runtime route", () => {
  beforeEach(() => {
    loadSiteSnapshot.mockReset();
  });

  it("passes host and slug to the snapshot loader and renders snapshot blocks", async () => {
    loadSiteSnapshot.mockResolvedValue({
      site: { host: "preview.example.com", locale: "en" },
      templateKey: "b2b-classic",
      page: {
        slug: ["preview", "demo"],
        blocks: [{ type: "hero", config: { title: "Snapshot Route" } }]
      }
    });

    const page = await SiteRuntimePage({
      params: Promise.resolve({ slug: ["preview", "demo"] })
    });
    const html = renderToStaticMarkup(page);

    expect(loadSiteSnapshot).toHaveBeenCalledWith("preview.example.com", [
      "preview",
      "demo"
    ]);
    expect(html).toContain("Snapshot Route");
  });
});
