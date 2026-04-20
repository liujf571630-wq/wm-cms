import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import { renderPage } from "./render-page";

describe("renderPage", () => {
  it("renders hero block from snapshot data", () => {
    const html = renderToStaticMarkup(
      renderPage({
        templateKey: "b2b-classic",
        page: {
          blocks: [{ type: "hero", config: { title: "Export Better" } }]
        }
      })
    );

    expect(html).toContain("Export Better");
  });

  it("renders fallback content for unsupported blocks", () => {
    const html = renderToStaticMarkup(
      renderPage({
        templateKey: "b2b-classic",
        page: {
          blocks: [{ type: "unknown-block", config: {} }]
        }
      })
    );

    expect(html).toContain("Unsupported block: unknown-block");
  });
});
