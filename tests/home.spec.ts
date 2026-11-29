import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test("renders the hero and core sections without console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });

    await page.goto("/");
    await expect(page).toHaveTitle(/Purna Sri Jayachandra/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Crafting interfaces. Engineering APIs. Shipping what matters.",
    );

    for (const id of [
      "about",
      "experience",
      "skills",
      "projects",
      "architecture",
      "certifications",
      "contact",
    ]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });

  test("primary navigation scrolls to sections", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Skills" }).click();
    await expect(page).toHaveURL(/#skills$/);
    await expect(page.locator("#skills")).toBeInViewport();
  });

  test("résumé download link points at the PDF", async ({ page, request }) => {
    await page.goto("/");
    const href = await page
      .getByRole("link", { name: /Résumé/ })
      .first()
      .getAttribute("href");
    expect(href).toMatch(/\.pdf$/);
    const res = await request.get(href!);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("pdf");
  });

  test("simulated terminal answers predefined commands", async ({ page }) => {
    await page.goto("/#about");
    const input = page.getByLabel("Terminal command");
    await input.fill("whoami");
    await input.press("Enter");
    await expect(page.getByRole("log", { name: "Terminal output" })).toContainText("Purna Sri Jayachandra");
    await input.fill("sudo rm -rf /");
    await input.press("Enter");
    await expect(page.getByRole("log", { name: "Terminal output" })).toContainText("permission denied");
  });

  test("content stays visible with reduced motion", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    const opacity = await page
      .getByText(/Full stack developer with 3\+ years/)
      .evaluate((el) => getComputedStyle(el).opacity);
    expect(Number(opacity)).toBe(1);
    await ctx.close();
  });
});
