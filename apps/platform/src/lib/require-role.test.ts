import { describe, expect, it } from "vitest";

import { requireRole } from "./require-role";

describe("requireRole", () => {
  it("allows an authorized role", () => {
    expect(() => requireRole("site_admin", "page.edit")).not.toThrow();
  });

  it("throws when the role is missing the permission", () => {
    expect(() => requireRole("content_editor", "template.import")).toThrow(
      "Forbidden: missing template.import"
    );
  });
});
