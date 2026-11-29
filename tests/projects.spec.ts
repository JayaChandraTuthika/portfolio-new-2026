import { expect, test } from "@playwright/test";

test("projects index filters by search", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projects & case studies");
  await page.getByLabel("Search projects").fill("Angular");
  await expect(page.getByRole("heading", { level: 3 })).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Kidolearning & Kidoschool" })).toBeVisible();
});

test("every case study renders its sections", async ({ page }) => {
  for (const slug of [
    "horizon-osint-platform",
    "auth-ms",
    "morecambe-fc",
    "sikh-channel",
    "kido-learning-platform",
    "gyde-website",
  ]) {
    await page.goto(`/projects/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Overview/ })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Architecture/ })).toBeVisible();
  }
});

test("unknown routes show the custom 404", async ({ page }) => {
  const res = await page.goto("/projects/does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByText("route not found")).toBeVisible();
});

test("architecture playground runs a deterministic simulation", async ({ page }) => {
  await page.goto("/architecture");
  await expect(page.getByText(/Educational simulation/)).toBeVisible();
  await page.getByRole("button", { name: /Happy path/ }).click();
  await expect(page.getByText("React renders 24 items")).toBeVisible({ timeout: 8000 });
  await page.getByRole("tab", { name: /Contact pipeline/ }).click();
  await expect(page.getByRole("heading", { name: "This site's contact pipeline" })).toBeVisible();
});
