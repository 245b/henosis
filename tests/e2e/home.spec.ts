import { test, expect } from "@playwright/test";

test("hero renders", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /Agen — local-first terminal agent/i })
  ).toBeVisible();
});
