import { expect, test } from "@playwright/test";
test("homepage has invitation anchors and switches language", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("အိုင်ဒင်");
  await expect(page.locator("#invitation")).toBeVisible();
  await page.locator("header").getByRole("button").first().click();
  await expect(page.locator("#hero-title")).toContainText("Aiden");
});
test("mobile page does not overflow horizontally", async ({ page }) => {
  await page.goto("/");
  const width = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
  }));
  expect(width.scroll).toBeLessThanOrEqual(width.client + 1);
});
