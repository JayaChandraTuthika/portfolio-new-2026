"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { setLenis } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/** Connects the root Lenis instance to GSAP's ticker + ScrollTrigger. */
function LenisBridge() {
  const lenis = useLenis(() => ScrollTrigger.update());

  useEffect(() => {
    if (!lenis) return;
    setLenis(lenis);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      setLenis(null);
    };
  }, [lenis]);

  return null;
}

/**
 * Lenis smooth scrolling. Disabled for reduced-motion users and on touch devices,
 * where native momentum scrolling already feels right.
 */
export function SmoothScroll() {
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)", true);
  const coarse = useMediaQuery("(pointer: coarse)", true);
  if (reduce || coarse) return null;
  return (
    <>
      <ReactLenis root options={{ autoRaf: false, lerp: 0.11, anchors: { offset: -88 } }} />
      <LenisBridge />
    </>
  );
}
