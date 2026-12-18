import type { Metadata } from "next";
import AvatarPlaceholder from "@/components/AvatarPlaceholder";
import ButtonLink from "@/components/ButtonLink";
import StatStrip from "@/components/StatStrip";
import { journals } from "@/lib/journals";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: site.role,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 md:px-8 md:pt-20">
      <h1 className="text-[clamp(3.5rem,12vw,9rem)] font-semibold leading-none tracking-[-0.045em]">About</h1>

      <StatStrip
        className="mt-10"
        stats={[
          { value: "3rd", label: "Year, BS IT" },
          { value: String(projects.length), label: "Projects built" },
          { value: String(new Set(projects.flatMap((p) => p.stack)).size), label: "Technologies used" },
          { value: String(journals.filter((j) => j.kind !== "Leisure stop").length), label: "Company visits" },
        ]}
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="max-w-sm">
          <AvatarPlaceholder name={site.name} />
        </div>
        <div>
          <p className="text-2xl font-medium leading-snug tracking-tight md:text-3xl">{site.about[0]}</p>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
            {site.about.slice(1).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h2 className="mt-16 text-2xl font-semibold tracking-tight">What I work with</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { t: "Web", d: "Next.js, React, TypeScript, Tailwind CSS" },
              { t: "Backend & data", d: "PHP, Flask, MySQL, MariaDB, SQLite" },
              { t: "ML & APIs", d: "scikit-learn, NLTK, OpenDota API" },
            ].map((c) => (
              <div key={c.t} className="glass glass-hover p-5">
                <p className="label !text-accent">{c.t}</p>
                <p className="mt-2 text-sm leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-16 text-2xl font-semibold tracking-tight">Education</h2>
          <ul className="glass mt-4 divide-y divide-rule px-5">
            {site.education.map((job) => (
              <li key={job.period} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr]">
                <span className="label pt-1">{job.period}</span>
                <span>
                  {job.title} <span className="text-muted">&middot; {job.place}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-12">
            <ButtonLink href="/resume">See my resume &rarr;</ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}
