import { expect, test } from "@playwright/test";

test("blog lists articles or the in-review state", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Notes on building for the web");
  const search = page.getByLabel("Search articles");
  if (await search.count()) {
    const first = page.locator("article h3 a").first();
    const title = await first.textContent();
    await first.click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title!.trim());
    await expect(page.getByRole("navigation", { name: "Table of contents" })).toBeAttached();
    await expect(page.getByRole("button", { name: "Copy code" }).first()).toBeVisible();
  } else {
    await expect(page.getByText("First articles are in review")).toBeVisible();
  }
});
