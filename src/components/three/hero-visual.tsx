"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const StackScene = dynamic(() => import("./stack-scene"), { ssr: false });

function canRun3D(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (window.innerWidth < 768) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  if ((nav.hardwareConcurrency ?? 8) < 4) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false;
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Hero visual: the server-rendered SVG paints instantly; the WebGL scene is
 * loaded after the browser is idle and cross-fades in on capable devices.
 * The scene pauses whenever it is off-screen or the tab is hidden.
 */
export function HeroVisual({ fallback }: { fallback: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [visible, setVisible] = useState(true);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (!canRun3D()) return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
    };
    let id: number;
    if (w.requestIdleCallback) id = w.requestIdleCallback(() => setEnabled(true), { timeout: 1500 });
    else id = window.setTimeout(() => setEnabled(true), 600);
    return () => {
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(id);
      window.clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    const onVis = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={ref} className="relative aspect-[640/560] w-full">
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-1000",
          ready ? "opacity-0" : "opacity-100",
        )}
      >
        {fallback}
      </div>
      {enabled && (
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            ready ? "opacity-100" : "opacity-0",
          )}
        >
          <StackScene
            theme={resolvedTheme === "light" ? "light" : "dark"}
            active={inView && visible}
            onReady={() => window.setTimeout(() => setReady(true), 150)}
          />
        </div>
      )}
    </div>
  );
}
