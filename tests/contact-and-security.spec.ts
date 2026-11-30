import { expect, test, type Page } from "@playwright/test";

const EMAILJS = "https://api.emailjs.com/api/v1.0/email/send";

const message = {
  name: "Test Person",
  email: "test@example.com",
  subject: "Hello there",
  message: "This is a sufficiently long test message for validation.",
};

async function fillForm(page: Page) {
  await page.getByLabel("Name", { exact: true }).fill(message.name);
  await page.getByLabel("Email", { exact: true }).fill(message.email);
  await page.getByLabel("Subject", { exact: true }).fill(message.subject);
  await page.getByLabel("Message", { exact: true }).fill(message.message);
  // The form drops anything submitted faster than a person could type it.
  await page.waitForTimeout(2600);
}

/** Stubs the EmailJS API and records what the browser sends to it. */
async function mockEmailJs(page: Page) {
  const requests: Array<Record<string, unknown>> = [];
  await page.route(EMAILJS, async (route) => {
    requests.push(route.request().postDataJSON() as Record<string, unknown>);
    await route.fulfill({ status: 200, contentType: "text/plain", body: "OK" });
  });
  return requests;
}

test("security headers are set", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["content-security-policy"]).toContain("connect-src 'self' https://api.emailjs.com");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("contact form validates before sending", async ({ page }) => {
  const requests = await mockEmailJs(page);
  await page.goto("/contact");
  await expect(page.getByText(/isn.t configured on this deployment/)).toHaveCount(0);
  await page.getByTestId("contact-submit").click();
  await expect(page.getByText("Please enter your name.")).toBeVisible();
  expect(requests).toHaveLength(0);
});

test("contact form sends through EmailJS, then rate-limits a second message", async ({ page }) => {
  const requests = await mockEmailJs(page);
  await page.goto("/contact");
  await fillForm(page);
  await page.getByTestId("contact-submit").click();
  await expect(page.getByText(/your message is on its way/)).toBeVisible();

  expect(requests).toHaveLength(1);
  const body = requests[0] as {
    service_id: string;
    template_id: string;
    user_id: string;
    template_params: Record<string, string>;
  };
  expect(body.service_id).toMatch(/^service_/);
  expect(body.template_id).toMatch(/^template_/);
  expect(body.user_id).toBeTruthy();
  expect(body.template_params).toMatchObject({
    contact_name: message.name,
    contact_email: message.email,
    contact_subject: message.subject,
    reply_to: message.email,
  });
  expect(body.template_params.contact_message).toContain(message.message);

  await fillForm(page);
  await page.getByTestId("contact-submit").click();
  await expect(page.getByText(/Please wait \d+s before sending another/)).toBeVisible();
  expect(requests).toHaveLength(1);
});

test("honeypot submissions look successful but send nothing", async ({ page }) => {
  const requests = await mockEmailJs(page);
  await page.goto("/contact");
  await page.locator("#website").fill("http://spam.example", { force: true });
  await fillForm(page);
  await page.getByTestId("contact-submit").click();
  await expect(page.getByText(/your message is on its way/)).toBeVisible();
  expect(requests).toHaveLength(0);
});

test("EmailJS errors are shown with an email fallback", async ({ page }) => {
  await page.route(EMAILJS, (route) =>
    route.fulfill({ status: 400, contentType: "text/plain", body: "The template ID is invalid" }),
  );
  await page.goto("/contact");
  await fillForm(page);
  await page.getByTestId("contact-submit").click();
  const alert = page.locator("#contact-status").getByRole("alert");
  await expect(alert).toContainText("The template ID is invalid");
  await expect(alert.getByRole("link", { name: "Email me" })).toHaveAttribute("href", /^mailto:/);
});

test("SEO endpoints respond", async ({ request }) => {
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap:");
  const og = await request.get("/opengraph-image");
  expect(og.headers()["content-type"]).toContain("image/png");
});
