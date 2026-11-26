import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Personal monogram: a "J" stroke that turns into a component bracket.
 * Pure SVG so it can be reused for the favicon and OG images.
 */
export function Monogram({ className, title = "Jayachandra" }: { className?: string; title?: string }) {
  const gid = `mono-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("size-8", className)}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--secondary)" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="11"
        fill="var(--card)"
        stroke={`url(#${gid})`}
        strokeWidth="1.5"
      />
      <path
        d="M11 14.5 7.5 20l3.5 5.5"
        fill="none"
        stroke="var(--muted)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 11v12.2a4.8 4.8 0 0 1-9.2 1.9"
        fill="none"
        stroke={`url(#${gid})`}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M27.5 14.5a6.5 6.5 0 1 1 0 11"
        fill="none"
        stroke="var(--fg)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="18.5" cy="11" r="1.6" fill="var(--secondary)" />
    </svg>
  );
}
