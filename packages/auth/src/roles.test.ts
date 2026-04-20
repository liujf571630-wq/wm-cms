import { describe, expect, it } from "vitest";

import { can } from "./roles";

describe("role permissions", () => {
  it("allows site admin to publish site", () => {
    expect(can("site_admin", "site.publish")).toBe(true);
  });

  it("prevents editor from importing template", () => {
    expect(can("content_editor", "template.import")).toBe(false);
  });
});
