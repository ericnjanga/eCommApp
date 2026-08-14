import { expect, test } from "@playwright/test";

test("storefront and legal pages are available", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Useful objects/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Objects of intention" })).toBeVisible();
  await page.getByRole("link", { name: "Privacy Policy" }).click();
  await expect(page.getByRole("heading", { name: "Privacy Policy" })).toBeVisible();
});
