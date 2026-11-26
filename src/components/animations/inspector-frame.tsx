"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A Figma-style selection frame — corner handles, a layer label and live
 * dimensions — drawn around its child. Purely decorative (aria-hidden).
 */
export function InspectorFrame({
  label,
  children,
  className,
  delay = 900,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const r = entry.contentRect;
      setSize({ w: Math.round(r.width), h: Math.round(r.height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handle = "absolute size-[7px] border border-primary bg-bg";

  return (
    <div className={cn("relative", className)}>
      <div ref={ref}>{children}</div>
      <div aria-hidden className="pointer-events-none absolute -inset-x-3 -inset-y-2 hidden md:block">
        <div
          className="draw-frame absolute inset-0 border border-primary/70"
          style={{ ["--d" as string]: delay }}
        />
        <div className="enter absolute inset-0" style={{ ["--d" as string]: delay + 700 }}>
          <span className={cn(handle, "-top-1 -left-1")} />
          <span className={cn(handle, "-top-1 -right-1")} />
          <span className={cn(handle, "-bottom-1 -left-1")} />
          <span className={cn(handle, "-right-1 -bottom-1")} />
          <span className="absolute -top-6 left-[-1px] rounded-t-[4px] bg-primary px-1.5 py-0.5 font-mono text-[10px] leading-4 text-white">
            {label}
          </span>
          {size && (
            <span className="absolute right-[-1px] -bottom-6 rounded-b-[4px] bg-primary px-1.5 py-0.5 font-mono text-[10px] leading-4 text-white tabular-nums">
              {size.w} × {size.h}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
