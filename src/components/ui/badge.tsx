import type * as React from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "primary" | "secondary" | "success" | "warning";

const tones: Record<Tone, string> = {
  neutral: "border-border bg-card-2/70 text-muted",
  primary: "border-primary/25 bg-primary/10 text-accent-text",
  secondary: "border-secondary/25 bg-secondary/10 text-secondary-text",
  success: "border-success/25 bg-success/10 text-success-text",
  warning: "border-warning/30 bg-warning/10 text-warning",
};

export function Badge({
  tone = "neutral",
  className,
  ...props
}: React.ComponentProps<"span"> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[0.7rem] leading-5 tracking-tight",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
