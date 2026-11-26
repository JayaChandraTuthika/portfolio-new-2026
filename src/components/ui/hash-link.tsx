"use client";

import Link from "next/link";
import type * as React from "react";
import { scrollToTarget } from "@/lib/scroll";

/** Smoothly scrolls to `/#section` when already on the home page; navigates otherwise. */
export function handleHashClick(e: React.MouseEvent<HTMLAnchorElement>, href: string, after?: () => void) {
  if (typeof window === "undefined" || window.location.pathname !== "/") return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  if (href === "/") {
    e.preventDefault();
    scrollToTarget(0, 0);
    history.replaceState(null, "", "/");
    after?.();
    return;
  }
  const hash = href.split("#")[1];
  if (!hash) return;
  const el = document.getElementById(hash);
  if (!el) return;
  e.preventDefault();
  scrollToTarget(`#${hash}`);
  history.replaceState(null, "", `/#${hash}`);
  after?.();
}

export function HashLink({ href, onClick, ...props }: React.ComponentProps<typeof Link> & { href: string }) {
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) handleHashClick(e, href);
      }}
      {...props}
    />
  );
}
