"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/animations";

// Clips its child and slides it slightly slower than the page as you scroll,
// which gives the image depth. The child is scaled up with CSS so the slide
// never reveals an empty edge. Only `transform` is animated.
export default function ParallaxCover({ children, className = "" }: { children: ReactNode; className?: string }) {
  const frame = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-parallax]",
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            // scrub: the tween is tied to scroll position instead of time.
            scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        // Positions can shift once fonts/images settle, so re-measure once.
        ScrollTrigger.refresh();
      });
    },
    { scope: frame },
  );

  return (
    <div ref={frame} className={`overflow-hidden ${className}`}>
      {/* `scale` (not `transform`) so it doesn't clash with GSAP's transform. */}
      <div data-parallax className="h-full w-full scale-[1.18]">
        {children}
      </div>
    </div>
  );
}
