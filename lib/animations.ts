import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

// Plugins must be registered once before use. Every component imports GSAP
// from this file, so registration is guaranteed to have happened.
gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export { gsap, ScrollTrigger, SplitText, useGSAP };

/**
 * Pass to gsap.matchMedia().add(). Animations only exist while the visitor has
 * NOT asked for reduced motion; otherwise the callback never runs and the page
 * simply stays in its normal, visible state.
 */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export const EASE_OUT = "power3.out";

/**
 * Fade + rise elements in as they scroll into view, staggering those that enter
 * together. CSS hides [data-reveal] up front (only when motion is allowed) so
 * there is no flash. fromTo() is used on purpose: with from(), GSAP would read
 * the CSS opacity of 0 as the end value and the element would never appear.
 */
export function revealOnScroll(elements: HTMLElement[]): void {
  ScrollTrigger.batch(elements, {
    start: "top 90%",
    once: true,
    onEnter: (batch) => {
      gsap.fromTo(
        batch,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.14, ease: EASE_OUT, overwrite: true },
      );
    },
  });
}
