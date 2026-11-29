import { connection, NextResponse, type NextRequest } from "next/server";
import { siteConfig } from "@/config/site";
import { contactSchema } from "@/lib/contact-schema";
import { mailProvider, sendContactEmail } from "@/lib/mailer";
import { rateLimit } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 10_000;
const MIN_FILL_MS = 2500;
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

function clientIp(req: NextRequest) {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown"
  );
}

function json(status: number, body: Record<string, unknown>, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export async function POST(req: NextRequest) {
  // 1. Same-origin only.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host) {
    let sameOrigin = false;
    try {
      sameOrigin = new URL(origin).host === host;
    } catch {
      sameOrigin = false;
    }
    if (!sameOrigin) return json(403, { ok: false, error: "Cross-origin requests are not allowed." });
  }

  // 2. Body size + JSON.
  const length = Number(req.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return json(413, { ok: false, error: "Message is too large." });
  let raw: unknown;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) return json(413, { ok: false, error: "Message is too large." });
    raw = JSON.parse(text);
  } catch {
    return json(400, { ok: false, error: "Invalid request body." });
  }

  // 3. Rate limit by IP.
  const limited = rateLimit(`contact:${clientIp(req)}`, LIMIT, WINDOW_MS);
  if (!limited.ok) {
    return json(
      429,
      {
        ok: false,
        error: `Too many messages. Please try again in ${Math.ceil(limited.retryAfter / 60)} minute(s).`,
      },
      { "Retry-After": String(limited.retryAfter) },
    );
  }

  // 4. Server-side validation.
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (key === "website") continue;
      fieldErrors[key] ??= issue.message;
    }
    // A filled honeypot shows up as a validation issue on `website` only — treat as a bot.
    if (Object.keys(fieldErrors).length === 0) return json(200, { ok: true });
    return json(422, { ok: false, error: "Please fix the highlighted fields.", fieldErrors });
  }
  const data = parsed.data;

  // 5. Bot heuristics: honeypot or implausibly fast submission → pretend success.
  if (data.website || (data.elapsed !== undefined && data.elapsed < MIN_FILL_MS)) {
    return json(200, { ok: true });
  }

  // 6. Delivery (EmailJS, or Resend as a fallback) — see src/lib/mailer.ts.
  const result = await sendContactEmail({
    name: data.name,
    email: data.email,
    subject: data.subject,
    message: data.message,
  });
  if (!result.ok) {
    if (result.error === "not-configured") {
      return json(503, {
        ok: false,
        error: `The contact form isn't configured yet. Please email ${siteConfig.email} directly.`,
        notConfigured: true,
      });
    }
    return json(502, { ok: false, error: result.error });
  }

  return json(200, { ok: true });
}

/** Reports (at request time) whether email delivery is configured. Never exposes values. */
export async function GET() {
  await connection();
  return json(200, { configured: mailProvider() !== null });
}
