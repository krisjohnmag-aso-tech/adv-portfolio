"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, revealOnScroll, MOTION_OK } from "@/lib/animations";

// Wraps a list and reveals its [data-reveal] children as they scroll into view.
// The children stay server-rendered; only the animation lives here.
export default function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        revealOnScroll(gsap.utils.toArray<HTMLElement>("[data-reveal]"));
      });
    },
    { scope: root },
  );

  return (
    <ul ref={root} className={className}>
      {children}
    </ul>
  );
}
