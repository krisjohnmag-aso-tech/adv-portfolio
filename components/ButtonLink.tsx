"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const MotionLink = motion.create(Link);

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  /** "solid" is the main action; "ghost" is the quieter outlined one. */
  variant?: "solid" | "ghost";
}

const STYLES = {
  solid: "border-ink bg-ink text-bg hover:bg-accent hover:border-accent hover:text-on-accent",
  ghost: "border-rule text-ink hover:border-ink",
};

// A pill button that lifts on hover and presses in on click.
export default function ButtonLink({ href, children, variant = "solid" }: ButtonLinkProps) {
  const reduce = useReducedMotion();

  return (
    <MotionLink
      href={href}
      // These props must always be present. motion adds tabindex="0" whenever
      // whileTap exists, so toggling it on the reduced-motion setting would make
      // the server HTML and browser HTML differ (a hydration error). Instead we
      // keep the props and set the movement to "none" under reduced motion.
      whileHover={{ y: reduce ? 0 : -2 }}
      whileTap={{ scale: reduce ? 1 : 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-colors duration-200 ${STYLES[variant]}`}
    >
      {children}
    </MotionLink>
  );
}
