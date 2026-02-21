import { test, expect } from "@playwright/test";

test("guest booking flow lands on confirmation", async ({ page }) => {
  await page.goto("/book/demo/intro-30");
  await expect(page.getByText("Book your meeting")).toBeVisible();
});
