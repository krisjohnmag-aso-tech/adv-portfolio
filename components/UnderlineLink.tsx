"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

// motion.create() gives us a Link that understands motion's props.
const MotionLink = motion.create(Link);

interface UnderlineLinkProps {
  href: string;
  children: ReactNode;
  /** Keeps the underline drawn (used for the current page in the nav). */
  active?: boolean;
  className?: string;
}

// A link whose underline draws in from the left on hover or keyboard focus.
// Only `transform` (scaleX) is animated.
export default function UnderlineLink({
  href,
  children,
  active = false,
  className = "",
}: UnderlineLinkProps) {
  const reduce = useReducedMotion();

  return (
    <MotionLink
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative inline-block ${className}`}
      // Parent sets the "state"; the child span below reacts to it via variants.
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
    >
      {children}
      <motion.span
        aria-hidden="true"
        className="absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current"
        variants={{ rest: { scaleX: active ? 1 : 0 }, hover: { scaleX: 1 } }}
        transition={reduce ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
    </MotionLink>
  );
}
