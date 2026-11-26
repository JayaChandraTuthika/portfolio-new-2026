"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Playground = dynamic(() => import("./playground"), {
  ssr: false,
  loading: () => <PlaygroundSkeleton />,
});

export function PlaygroundSkeleton() {
  return (
    <div
      className="overflow-hidden rounded-3xl border border-border-strong bg-bg-elevated"
      aria-busy="true"
      aria-label="Loading architecture playground"
    >
      <div className="h-10 border-b border-border bg-warning/[0.05]" />
      <div className="flex gap-2 border-b border-border px-3 py-2">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="h-8 w-28 animate-pulse rounded-lg bg-card-2" />
        ))}
      </div>
      <div className="grid lg:grid-cols-[1fr_340px]">
        <div className="relative h-[420px] bg-dots sm:h-[500px] lg:h-[600px]">
          <div className="absolute inset-0 grid place-items-center font-mono text-xs text-subtle">
            Loading diagram…
          </div>
        </div>
        <div className="hidden space-y-3 border-l border-border p-5 lg:block">
          <div className="h-5 w-2/3 animate-pulse rounded bg-card-2" />
          <div className="h-16 animate-pulse rounded bg-card-2" />
          <div className="h-12 animate-pulse rounded-xl bg-card-2" />
          <div className="h-12 animate-pulse rounded-xl bg-card-2" />
          <div className="h-36 animate-pulse rounded-lg bg-card-2" />
        </div>
      </div>
    </div>
  );
}

/** Loads React Flow only when the playground is about to scroll into view. */
export function LazyPlayground() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <div ref={ref}>{show ? <Playground /> : <PlaygroundSkeleton />}</div>;
}
