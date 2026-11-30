"use client";

import { send } from "@emailjs/browser";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { siteConfig } from "@/config/site";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

type Status = { state: "idle" } | { state: "success" } | { state: "error"; message: string };

const { serviceId, templateId, publicKey } = siteConfig.emailjs;
const configured = Boolean(serviceId && templateId && publicKey);

/** Real people take longer than this to fill in four fields. Faster submissions are bots. */
const MIN_FILL_MS = 2500;
/** One message per minute from the same browser. */
const MIN_GAP_MS = 60_000;
const LAST_SENT_KEY = "contact:last-sent";

function readLastSent(fallback: number) {
  try {
    return Number(window.localStorage.getItem(LAST_SENT_KEY)) || fallback;
  } catch {
    return fallback;
  }
}

function writeLastSent(time: number) {
  try {
    window.localStorage.setItem(LAST_SENT_KEY, String(time));
  } catch {
    // Storage can be unavailable (private mode, blocked cookies). The in-memory value still applies.
  }
}

/**
 * Contact form. Sends straight from the browser with EmailJS (`@emailjs/browser`), the same
 * way the previous portfolio did, using the IDs in `siteConfig.emailjs`.
 * Before sending it validates with Zod, drops bots (honeypot + fill time) and allows one
 * message per minute. If EmailJS isn't configured the form says so and offers a mailto link.
 */
export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const lastSentAt = useRef(0);
  const mountedAt = useRef<number | null>(null);
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", website: "" },
    mode: "onTouched",
  });
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = form;
  const messageLength = useWatch({ control, name: "message" })?.length ?? 0;

  // Starts when a field is first focused (not the submit button), to measure fill time.
  const startTimer = (e: React.FocusEvent<HTMLFormElement>) => {
    if (mountedAt.current !== null || e.target instanceof HTMLButtonElement) return;
    mountedAt.current = performance.now();
  };

  async function submit(values: ContactInput) {
    setStatus({ state: "idle" });
    const tooFast = mountedAt.current !== null && performance.now() - mountedAt.current < MIN_FILL_MS;

    // Bots fill the hidden field or submit implausibly fast: show success, send nothing.
    if (values.website || tooFast) {
      setStatus({ state: "success" });
      reset();
      mountedAt.current = null;
      return;
    }

    const waitMs = readLastSent(lastSentAt.current) + MIN_GAP_MS - Date.now();
    if (waitMs > 0) {
      setStatus({
        state: "error",
        message: `You've just sent a message. Please wait ${Math.ceil(waitMs / 1000)}s before sending another.`,
      });
      return;
    }

    try {
      await send(
        serviceId,
        templateId,
        {
          // Same variable names as the previous portfolio's EmailJS template.
          contact_name: values.name,
          contact_email: values.email,
          contact_message: `Subject: ${values.subject}\n\n${values.message}`,
          contact_subject: values.subject,
          reply_to: values.email,
          from_name: values.name,
        },
        { publicKey },
      );
      const now = Date.now();
      lastSentAt.current = now;
      writeLastSent(now);
      setStatus({ state: "success" });
      reset();
      mountedAt.current = null;
    } catch (error) {
      const detail =
        error && typeof error === "object" && "text" in error && typeof error.text === "string"
          ? error.text.trim()
          : "";
      if (detail) console.error("EmailJS error:", error);
      setStatus({
        state: "error",
        message: detail
          ? `Sorry, the message couldn't be sent (${detail.slice(0, 120)}). Please try again later.`
          : "Network error — please check your connection and try again.",
      });
    }
  }

  const disabled = !configured;

  return (
    <form
      onSubmit={(e) => void handleSubmit(submit)(e)}
      onFocus={startTimer}
      noValidate
      className="relative space-y-5"
      aria-describedby="contact-status"
    >
      {disabled && (
        <div
          className="flex gap-3 rounded-xl border border-warning/30 bg-warning/10 p-4 text-sm text-fg"
          role="note"
        >
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
          <p>
            The contact form isn&apos;t configured on this deployment yet. Please email me directly at{" "}
            <a className="font-medium text-accent-text underline underline-offset-4" href={`mailto:${email}`}>
              {email}
            </a>
            .
          </p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name?.message}>
          <Input
            id="name"
            autoComplete="name"
            placeholder="Your name"
            disabled={disabled}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
        </Field>
        <Field id="email" label="Email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            disabled={disabled}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
        </Field>
      </div>
      <Field id="subject" label="Subject" error={errors.subject?.message}>
        <Input
          id="subject"
          placeholder="Role, project or question"
          disabled={disabled}
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          {...register("subject")}
        />
      </Field>
      <Field
        id="message"
        label="Message"
        error={errors.message?.message}
        hint={
          <span className={cn("tabular-nums", messageLength > 4000 && "text-danger")}>
            {messageLength}/4000
          </span>
        }
      >
        <Textarea
          id="message"
          rows={6}
          placeholder="A little context goes a long way…"
          disabled={disabled}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
      </Field>

      {/* Honeypot: visually hidden, skipped by keyboard and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="flex flex-col-reverse gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-subtle">
          Protected by validation, a honeypot and rate limiting. No tracking.
        </p>
        {disabled ? (
          <Button asChild size="lg">
            <a href={`mailto:${email}`}>
              <Mail /> Email me instead
            </a>
          </Button>
        ) : (
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            data-testid="contact-submit"
            className="overflow-hidden"
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin" />
            ) : (
              // The paper plane from the old portfolio: it takes off when a message is sent.
              <motion.span
                aria-hidden
                className="inline-flex"
                initial={false}
                animate={
                  status.state === "success"
                    ? { x: [0, 6, 46], y: [0, 2, -34], rotate: [0, 8, -18], opacity: [1, 1, 0] }
                    : { x: 0, y: 0, rotate: 0, opacity: 1 }
                }
                transition={{ duration: status.state === "success" ? 0.9 : 0.3, ease: "easeIn" }}
              >
                <Send />
              </motion.span>
            )}
            {isSubmitting ? "Sending…" : status.state === "success" ? "Sent!" : "Send message"}
          </Button>
        )}
      </div>

      <div id="contact-status" aria-live="polite" className="min-h-0">
        <AnimatePresence mode="wait">
          {status.state === "success" && (
            <motion.div
              key="ok"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex gap-3 rounded-xl border border-success/30 bg-success/10 p-4 text-sm"
              role="status"
            >
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success-text" aria-hidden />
              <p>Thanks — your message is on its way. I&apos;ll get back to you soon.</p>
            </motion.div>
          )}
          {status.state === "error" && (
            <motion.div
              key="err"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex gap-3 rounded-xl border border-danger/30 bg-danger/10 p-4 text-sm"
              role="alert"
            >
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden />
              <p>
                {status.message}{" "}
                <a
                  className="font-medium text-accent-text underline underline-offset-4"
                  href={`mailto:${email}`}
                >
                  Email me
                </a>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label htmlFor={id}>{label}</Label>
        {hint && <span className="font-mono text-[0.68rem] text-subtle">{hint}</span>}
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
