"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

type Status =
  { state: "idle" } | { state: "success" } | { state: "error"; message: string; notConfigured?: boolean };

/**
 * Contact form. Asks the server (at runtime) whether email delivery is configured, so
 * pages stay fully static while env vars can still be set per deployment.
 * When delivery isn't configured the form says so and offers a mailto link.
 */
export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [configured, setConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/contact", { signal: ctrl.signal, cache: "no-store" })
      .then((r) => r.json())
      .then((d: { configured?: boolean }) => setConfigured(Boolean(d.configured)))
      .catch(() => {});
    return () => ctrl.abort();
  }, []);
  const mountedAt = useRef<number | null>(null);
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", website: "" },
    mode: "onTouched",
  });
  const {
    register,
    handleSubmit,
    setError,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = form;
  const messageLength = useWatch({ control, name: "message" })?.length ?? 0;

  const startTimer = () => {
    if (mountedAt.current === null) mountedAt.current = performance.now();
  };

  async function submit(values: ContactInput) {
    setStatus({ state: "idle" });
    const elapsed = mountedAt.current === null ? 0 : Math.round(performance.now() - mountedAt.current);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, elapsed }),
      });
      const body = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
        notConfigured?: boolean;
      };
      if (res.ok && body.ok) {
        setStatus({ state: "success" });
        reset();
        mountedAt.current = null;
        return;
      }
      if (body.fieldErrors) {
        for (const [k, v] of Object.entries(body.fieldErrors)) {
          if (k in values) setError(k as keyof ContactInput, { message: v });
        }
      }
      setStatus({
        state: "error",
        message: body.error ?? "Something went wrong. Please try again.",
        notConfigured: body.notConfigured,
      });
    } catch {
      setStatus({ state: "error", message: "Network error — please check your connection and try again." });
    }
  }

  const disabled = configured === false;

  return (
    <form
      onSubmit={(e) => void handleSubmit(submit)(e)}
      onFocus={startTimer}
      noValidate
      className="relative space-y-5"
      aria-describedby="contact-status"
    >
      {configured === false && (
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
