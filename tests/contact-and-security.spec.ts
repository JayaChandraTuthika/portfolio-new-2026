import { expect, test } from "@playwright/test";

const valid = {
  name: "Test Person",
  email: "test@example.com",
  subject: "Hello there",
  message: "This is a sufficiently long test message for validation.",
  website: "",
  elapsed: 10_000,
};

test("security headers are set", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("contact API reports configuration without leaking values", async ({ request }) => {
  const res = await request.get("/api/contact");
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(Object.keys(body)).toEqual(["configured"]);
});

test("contact API validates input on the server", async ({ request }) => {
  const res = await request.post("/api/contact", { data: { ...valid, email: "nope", message: "short" } });
  expect(res.status()).toBe(422);
  const body = await res.json();
  expect(body.fieldErrors.email).toBeTruthy();
  expect(body.fieldErrors.message).toBeTruthy();
});

test("honeypot submissions are silently accepted and dropped", async ({ request }) => {
  const res = await request.post("/api/contact", { data: { ...valid, website: "http://spam.example" } });
  expect(res.status()).toBe(200);
});

test("cross-origin posts are rejected", async ({ request }) => {
  const res = await request.post("/api/contact", {
    data: valid,
    headers: { Origin: "https://evil.example" },
  });
  expect(res.status()).toBe(403);
});

test("contact form shows client-side validation or the not-configured notice", async ({ page }) => {
  await page.goto("/contact");
  const submit = page.getByTestId("contact-submit");
  await page.waitForLoadState("networkidle");
  if (await submit.count()) {
    await submit.click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();
  } else {
    await expect(page.getByText(/isn.t configured on this deployment/)).toBeVisible();
    await expect(page.getByRole("link", { name: /Email me instead/ })).toHaveAttribute("href", /^mailto:/);
  }
});

test("SEO endpoints respond", async ({ request }) => {
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap:");
  const og = await request.get("/opengraph-image");
  expect(og.headers()["content-type"]).toContain("image/png");
});
