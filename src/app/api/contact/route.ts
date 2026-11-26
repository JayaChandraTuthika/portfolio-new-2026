import { connection, NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/config/site";
import { contactSchema } from "@/lib/contact-schema";
import { rateLimit } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 10_000;
const MIN_FILL_MS = 2500;
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

function escapeHtml(s: string) {
  return s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
}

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

  // 6. Delivery.
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return json(503, {
      ok: false,
      error: `The contact form isn't configured yet. Please email ${siteConfig.email} directly.`,
      notConfigured: true,
    });
  }

  const resend = new Resend(apiKey);
  const subject = `[Portfolio] ${data.subject}`.replace(/[\r\n]+/g, " ");
  const text = `From: ${data.name} <${data.email}>\n\n${data.message}`;
  const html = `<p><strong>From:</strong> ${escapeHtml(data.name)} &lt;${escapeHtml(data.email)}&gt;</p><p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p><hr/><p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`;

  try {
    const { error } = await resend.emails.send({ from, to: [to], replyTo: data.email, subject, text, html });
    if (error) {
      console.error("[contact] Resend error:", error.name);
      return json(502, {
        ok: false,
        error: "The message could not be sent. Please try again or email me directly.",
      });
    }
  } catch (err) {
    console.error("[contact] Delivery failed:", err instanceof Error ? err.name : "unknown");
    return json(502, {
      ok: false,
      error: "The message could not be sent. Please try again or email me directly.",
    });
  }

  return json(200, { ok: true });
}

/** Reports (at request time) whether email delivery is configured. Never exposes values. */
export async function GET() {
  await connection();
  const configured = Boolean(
    process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL,
  );
  return json(200, { configured });
}
