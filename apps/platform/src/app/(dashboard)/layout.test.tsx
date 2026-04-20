import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import DashboardLayout from "./layout";

describe("dashboard layout", () => {
  afterEach(() => {
    delete process.env.WM_ENABLE_DEV_SESSION;
    delete process.env.WM_DEV_ROLE;
  });

  it("rejects access when no session is available", () => {
    expect(() =>
      renderToStaticMarkup(
        <DashboardLayout>
          <div>Private dashboard</div>
        </DashboardLayout>
      )
    ).toThrow("Unauthorized: no dashboard session");
  });
});
