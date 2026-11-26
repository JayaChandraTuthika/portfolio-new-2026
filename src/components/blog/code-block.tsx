"use client";

import { Check, Copy } from "lucide-react";
import { isValidElement, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Wraps Shiki's <pre> with a language label and a copy button. */
export function CodeBlock({ className, children, ...props }: React.ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const childClass = isValidElement(children)
    ? (children.props as { className?: string }).className
    : undefined;
  const lang = /language-([\w-]+)/.exec(`${childClass ?? ""} ${className ?? ""}`)?.[1];

  return (
    <div className="group relative my-7 overflow-hidden rounded-xl border border-border bg-[var(--code-bg)]">
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <span className="font-mono text-[0.68rem] tracking-wider text-subtle uppercase">
          {lang ?? "code"}
        </span>
        <button
          type="button"
          onClick={async () => {
            const text = ref.current?.innerText ?? "";
            try {
              await navigator.clipboard.writeText(text);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1600);
            } catch {
              /* clipboard unavailable */
            }
          }}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[0.68rem] text-subtle transition-colors hover:bg-card-2 hover:text-fg"
          aria-label={copied ? "Code copied" : "Copy code"}
        >
          {copied ? (
            <Check className="size-3.5 text-success-text" aria-hidden />
          ) : (
            <Copy className="size-3.5" aria-hidden />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        ref={ref}
        className={cn(
          "overflow-x-auto px-4 py-4 font-mono text-[0.82rem] leading-relaxed [&_code]:font-mono",
          className,
        )}
        tabIndex={0}
        {...props}
      >
        {children}
      </pre>
    </div>
  );
}
