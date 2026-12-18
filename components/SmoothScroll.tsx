"use client";

import type { ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/animations";

// Wraps the app and adds inertial smooth scrolling with Lenis, wired to
// ScrollTrigger so scroll-based animations stay in sync.
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Reduced motion: this never runs, so the browser's native scroll is used.
    mm.add(MOTION_OK, () => {
      // autoRaf off: we drive Lenis from GSAP's ticker instead, so both
      // libraries share one animation loop.
      const lenis = new Lenis({ autoRaf: false, anchors: true });

      // Tell ScrollTrigger whenever Lenis moves the page.
      lenis.on("scroll", ScrollTrigger.update);

      // GSAP's ticker gives time in seconds; Lenis wants milliseconds.
      const onTick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(onTick);

      // Don't let GSAP "catch up" after a lag spike; that causes scroll jumps.
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(onTick);
        gsap.ticker.lagSmoothing(500, 33); // restore GSAP defaults
        lenis.destroy();
      };
    });
  });

  return <>{children}</>;
}
