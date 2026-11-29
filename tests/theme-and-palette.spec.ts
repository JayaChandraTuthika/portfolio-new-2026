import { expect, test } from "@playwright/test";

test("theme can be switched and persists across reloads", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("theme-toggle").click();
  await page.getByRole("menuitemradio", { name: "Light" }).click();
  await expect(page.locator("html")).toHaveClass(/light/);

  await page.reload();
  await expect(page.locator("html")).toHaveClass(/light/);

  await page.getByTestId("theme-toggle").click();
  await page.getByRole("menuitemradio", { name: "Dark" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("command palette opens with Ctrl+K and navigates to a project", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.type("Horizon");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/projects\/horizon-osint-platform$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Horizon");
});
