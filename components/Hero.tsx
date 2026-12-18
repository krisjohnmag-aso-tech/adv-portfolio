"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK, EASE_OUT } from "@/lib/animations";
import { site } from "@/lib/site";
import ButtonLink from "./ButtonLink";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  // `scope` limits every selector below to elements inside `root`.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const title = root.current?.querySelector<HTMLElement>("[data-hero-title]");
        if (!title) return;
        const items = gsap.utils.toArray<HTMLElement>("[data-hero-item]");

        // Split the headline into lines; `mask: "lines"` clips each line so it slides
        // up from behind an invisible edge. autoSplit waits for the web font and
        // re-splits if the text re-wraps on resize.
        const split = SplitText.create(title, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) => {
            // CSS hides the title until now (see globals.css) to avoid a flash.
            gsap.set(title, { visibility: "visible" });
            return gsap.from(self.lines, { yPercent: 115, duration: 1.2, stagger: 0.14, ease: "power4.out" });
          },
        });

        gsap.set(items, { visibility: "visible" });
        gsap.from(items, { opacity: 0, y: 20, duration: 0.9, stagger: 0.12, delay: 0.5, ease: EASE_OUT });

        // Runs when the media query stops matching or the component unmounts.
        // Reverting puts the original text back in the DOM.
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="mx-auto max-w-6xl px-5 pb-24 pt-12 md:px-8 md:pb-32 md:pt-24">
      <p
        data-hero-item
        className="inline-flex items-center gap-2 rounded-full border border-rule px-4 py-1.5 text-sm text-muted"
      >
        <span aria-hidden="true" className="pulse-dot inline-block h-2 w-2 rounded-full bg-accent" />
        {site.course} &middot; {site.year}
      </p>
      <h1
        data-hero-title
        className="mt-10 text-[clamp(3.1rem,10vw,9rem)] font-semibold leading-[1.02] tracking-[-0.045em]"
      >
        {site.displayName[0]} <span className="whitespace-nowrap text-accent">{site.displayName[1]}</span>
      </h1>
      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <p data-hero-item className="max-w-lg text-lg leading-relaxed text-muted md:text-xl">
          {site.intro}
        </p>
        <div data-hero-item className="flex flex-wrap gap-3">
          <ButtonLink href="/work">View my work</ButtonLink>
          <ButtonLink href="/about" variant="ghost">
            About me
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
