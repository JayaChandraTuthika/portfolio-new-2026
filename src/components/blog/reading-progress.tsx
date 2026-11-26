"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

/** Progress through the article body (not the whole page). */
export function ReadingProgress({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80px", "end end"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[61] h-[3px] origin-left bg-gradient-to-r from-secondary to-primary"
      />
      <div ref={ref}>{children}</div>
    </>
  );
}
