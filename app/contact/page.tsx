import type { Metadata } from "next";
import CopyEmail from "@/components/CopyEmail";
import UnderlineLink from "@/components/UnderlineLink";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name}.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 md:px-8 md:pt-20">
      <h1 className="text-[clamp(3.5rem,12vw,9rem)] font-semibold leading-none tracking-[-0.045em]">
        Let&apos;s talk.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted">
        Internships, collaborations or just a good question: email is the fastest way to reach me.
      </p>

      <p className="mt-16 break-all text-[clamp(1.8rem,6vw,4.5rem)] font-semibold leading-tight tracking-[-0.03em]">
        <a href={`mailto:${site.email}`} className="transition-colors duration-200 hover:text-accent">
          {site.email}
        </a>
      </p>
      <div className="mt-6">
        <CopyEmail email={site.email} />
      </div>

      <h2 className="label mt-20">Elsewhere</h2>
      <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-lg">
        {site.socials.map((social) => (
          <li key={social.label}>
            <UnderlineLink href={social.href}>{social.label}</UnderlineLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
