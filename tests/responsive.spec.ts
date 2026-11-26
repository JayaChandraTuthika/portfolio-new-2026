import { expect, test } from "@playwright/test";

test("mobile menu opens and navigates", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("mobile-menu-button").click();
  const menu = page.getByRole("dialog");
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Projects" }).click();
  await expect(menu).toBeHidden();
  await expect(page.locator("#projects")).toBeInViewport();
});

test("no horizontal overflow on small screens", async ({ page }) => {
  for (const path of ["/", "/projects", "/projects/kido-learning-platform", "/blog", "/architecture"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(1);
  }
});
