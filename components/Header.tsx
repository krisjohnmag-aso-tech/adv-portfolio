"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import UnderlineLink from "./UnderlineLink";
import { site } from "@/lib/site";

const NAV = [
  { href: "/work", label: "Work", match: (p: string) => p.startsWith("/work") },
  { href: "/journal", label: "Journal", match: (p: string) => p === "/journal" },
  { href: "/resume", label: "Resume", match: (p: string) => p === "/resume" },
  { href: "/about", label: "About", match: (p: string) => p === "/about" },
];

export default function Header() {
  const pathname = usePathname();
  // Fully see-through at the top of the page so the background shows; frosted once scrolled.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300 print:hidden ${
        scrolled ? "border-rule bg-bg/70 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 md:px-8">
        <Link href="/" aria-label={`${site.name}, home`} className="text-lg font-semibold tracking-tight">
          {site.shortName}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex gap-6 text-sm md:gap-8">
            {NAV.map((item) => (
              <li key={item.href}>
                <UnderlineLink href={item.href} active={item.match(pathname)}>
                  {item.label}
                </UnderlineLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
