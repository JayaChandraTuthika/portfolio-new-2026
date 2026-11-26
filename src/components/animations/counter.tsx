"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * Animated number. Server-renders the final value (correct without JS),
 * then counts up the first time it scrolls into view.
 */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const started = useRef(false);

  useEffect(() => {
    if (reduce || started.current) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    // Only reset if the number is still below the fold — avoids a visible flash.
    if (!inView && r.top > window.innerHeight) {
      setDisplay(0);
      return;
    }
    if (inView) {
      started.current = true;
      const controls = animate(0, value, {
        duration: 1.6,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (v) => setDisplay(Math.round(v)),
      });
      return () => controls.stop();
    }
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}
