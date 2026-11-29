import "server-only";
import { Resend } from "resend";

/**
 * Contact-form email delivery.
 *
 * Primary provider: **EmailJS**, the same service and template as the previous portfolio.
 * It is called from the server through EmailJS's REST API, so the service/template IDs and
 * keys never reach the browser and the API route keeps its validation, honeypot and rate limit.
 *
 * Optional fallback: **Resend**, if you'd rather send through your own domain.
 */

export interface ContactMail {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type MailProvider = "emailjs" | "resend";

export type SendResult = { ok: true; provider: MailProvider } | { ok: false; error: string };

const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

function emailjsConfig() {
  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  if (!serviceId || !templateId || !publicKey) return null;
  return {
    serviceId,
    templateId,
    publicKey,
    // Only needed when "Use Private Key" (strict mode) is enabled in EmailJS → Account → Security.
    privateKey: process.env.EMAILJS_PRIVATE_KEY || undefined,
    // Overridable for local testing against a mock server.
    endpoint: process.env.EMAILJS_API_URL || EMAILJS_ENDPOINT,
  };
}

function resendConfig() {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) return null;
  return { apiKey, to, from };
}

/** Which provider is configured (EmailJS wins if both are). Never exposes values. */
export function mailProvider(): MailProvider | null {
  if (emailjsConfig()) return "emailjs";
  if (resendConfig()) return "resend";
  return null;
}

async function sendWithEmailjs(
  mail: ContactMail,
  cfg: NonNullable<ReturnType<typeof emailjsConfig>>,
): Promise<SendResult> {
  // Parameter names match the existing EmailJS template from the old site
  // ({{contact_name}}, {{contact_email}}, {{contact_message}}). The subject is also
  // folded into the message so it shows up even if the template doesn't use {{contact_subject}}.
  const template_params = {
    contact_name: mail.name,
    contact_email: mail.email,
    contact_subject: mail.subject,
    contact_message: `Subject: ${mail.subject}\n\n${mail.message}`,
    reply_to: mail.email,
    from_name: mail.name,
  };

  try {
    const res = await fetch(cfg.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: cfg.serviceId,
        template_id: cfg.templateId,
        user_id: cfg.publicKey,
        ...(cfg.privateKey && { accessToken: cfg.privateKey }),
        template_params,
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (res.ok) return { ok: true, provider: "emailjs" };

    const detail = (await res.text().catch(() => "")).slice(0, 200);
    if (res.status === 403 && /non-browser/i.test(detail)) {
      console.error(
        "[contact] EmailJS refused a server request. Enable “Allow EmailJS API for non-browser applications” in EmailJS → Account → Security.",
      );
    } else {
      console.error(`[contact] EmailJS error ${res.status}: ${detail}`);
    }
    return { ok: false, error: "The message could not be sent. Please try again or email me directly." };
  } catch (err) {
    console.error("[contact] EmailJS request failed:", err instanceof Error ? err.name : "unknown");
    return { ok: false, error: "The message could not be sent. Please try again or email me directly." };
  }
}

function escapeHtml(s: string) {
  return s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
}

async function sendWithResend(
  mail: ContactMail,
  cfg: NonNullable<ReturnType<typeof resendConfig>>,
): Promise<SendResult> {
  const resend = new Resend(cfg.apiKey);
  const subject = `[Portfolio] ${mail.subject}`.replace(/[\r\n]+/g, " ");
  const text = `From: ${mail.name} <${mail.email}>\n\n${mail.message}`;
  const html = `<p><strong>From:</strong> ${escapeHtml(mail.name)} &lt;${escapeHtml(mail.email)}&gt;</p><p><strong>Subject:</strong> ${escapeHtml(mail.subject)}</p><hr/><p style="white-space:pre-wrap">${escapeHtml(mail.message)}</p>`;
  try {
    const { error } = await resend.emails.send({
      from: cfg.from,
      to: [cfg.to],
      replyTo: mail.email,
      subject,
      text,
      html,
    });
    if (error) {
      console.error("[contact] Resend error:", error.name);
      return { ok: false, error: "The message could not be sent. Please try again or email me directly." };
    }
    return { ok: true, provider: "resend" };
  } catch (err) {
    console.error("[contact] Resend request failed:", err instanceof Error ? err.name : "unknown");
    return { ok: false, error: "The message could not be sent. Please try again or email me directly." };
  }
}

export async function sendContactEmail(mail: ContactMail): Promise<SendResult> {
  const ejs = emailjsConfig();
  if (ejs) return sendWithEmailjs(mail, ejs);
  const rs = resendConfig();
  if (rs) return sendWithResend(mail, rs);
  return { ok: false, error: "not-configured" };
}
