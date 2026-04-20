import { test, expect } from "@playwright/test";

test("connects the first B2B site from platform pages to site preview", async ({
  page
}) => {
  await page.goto("http://localhost:3000/sites/demo/pages");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Pages"
    })
  ).toBeVisible();
  await expect(page.getByText("Current site: demo")).toBeVisible();

  await page.getByRole("link", { name: "Open preview" }).click();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "WM CMS Preview"
    })
  ).toBeVisible();
  await expect(page.getByText("Previewing site: demo")).toBeVisible();
});
