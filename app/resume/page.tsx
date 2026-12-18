import type { Metadata } from "next";
import Link from "next/link";
import CertificateCard from "@/components/CertificateCard";
import ResumeNav from "@/components/ResumeNav";
import StatStrip from "@/components/StatStrip";
import PrintButton from "@/components/PrintButton";
import { certificates } from "@/lib/certificates";
import { journals } from "@/lib/journals";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${site.name}: ${site.role}. Education, projects, skills and certificates.`,
};

// Skills are grouped from the stacks used in the projects on this site.
const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "PHP", "Python", "SQL"] },
  { group: "Web", items: ["Next.js", "React", "Tailwind CSS", "Flask"] },
  { group: "Data", items: ["MySQL", "MariaDB", "SQLite", "Firebase Auth", "Relational schema design"] },
  { group: "Machine learning", items: ["scikit-learn", "NLTK", "Working with live APIs (OpenDota)"] },
];

const industryVisits = journals.filter((j) => j.kind !== "Leisure stop");

const sections = [
  { id: "summary", label: "Summary" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "field", label: "Field experience" },
  { id: "certificates", label: "Certificates" },
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-16 scroll-mt-40 print:mt-8 print:break-inside-avoid-page">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-4 border-t border-rule pt-6">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pb-8 pt-12 md:px-8 md:pt-20">
      <header>
        <p className="label">Resume</p>
        <h1 className="mt-3 text-[clamp(2.5rem,8vw,5.5rem)] font-semibold leading-none tracking-[-0.04em]">
          {site.name}
        </h1>
        <p className="mt-4 text-xl text-muted">{site.role}, Holy Cross of Davao College</p>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <li>
            <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-accent">
              {site.email}
            </a>
          </li>
          {site.socials
            .filter((s) => s.label !== "Email")
            .map((s) => (
              <li key={s.label}>
                <a href={s.href} className="underline underline-offset-4 hover:text-accent">
                  {s.label}
                </a>
              </li>
            ))}
        </ul>
        <div className="mt-8 print:hidden">
          <PrintButton />
        </div>
      </header>

      <StatStrip
        className="mt-10 print:hidden"
        stats={[
          { value: String(projects.length), label: "Projects" },
          { value: String(new Set(projects.flatMap((p) => p.stack)).size), label: "Technologies" },
          { value: String(industryVisits.length), label: "Company visits" },
          { value: String(certificates.length), label: "Certificate" },
        ]}
      />
      <ResumeNav items={sections} />

      <Section id="summary" title="Summary">
        <p className="max-w-2xl text-lg leading-relaxed">{site.about[1]}</p>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">{site.about[2]}</p>
      </Section>

      <Section id="education" title="Education">
        <ul className="divide-y divide-rule">
          {site.education.map((item) => (
            <li key={item.title} className="grid gap-1 py-3 first:pt-0 sm:grid-cols-[10rem_1fr]">
              <span className="label pt-1">{item.period}</span>
              <span>
                <span className="font-medium">{item.title}</span>
                <span className="block text-muted">{item.place}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="What I can do">
        <dl className="grid gap-6 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group} className="glass glass-hover p-5">
              <dt className="label">{s.group}</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span key={item} className="rounded-full border border-rule px-3 py-1 text-sm">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="projects" title="Projects">
        <ul className="space-y-8">
          {projects.map((p) => (
            <li key={p.slug} className="glass glass-hover p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-semibold">
                  <Link href={`/work/${p.slug}`} className="underline-offset-4 hover:underline">
                    {p.title}
                  </Link>
                </h3>
                <span className="label">
                  {p.role} &middot; {p.year}
                </span>
              </div>
              <p className="mt-2 leading-relaxed text-muted">{p.tagline}</p>
              <p className="mt-2 text-sm">
                <span className="label">Stack: </span>
                {p.stack.join(", ")}
              </p>
              <p className="mt-1 text-sm text-muted">{p.metrics.map((m) => `${m.value} ${m.label.toLowerCase()}`).join(" · ")}</p>
              {p.repo && (
                <a
                  href={p.repo}
                  className="mt-1 inline-block text-sm underline underline-offset-4 hover:text-accent print:hidden"
                >
                  Source on GitHub &nearr;
                </a>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="field" title="Field experience">
        <p className="max-w-2xl text-muted">
          A three-day educational tour in Cebu, November 25 to 27, 2026, with {industryVisits.length} company and
          science visits. Each one is written up in the{" "}
          <Link href="/journal" className="underline underline-offset-4 hover:text-accent">
            field journal
          </Link>
          .
        </p>
        <ul className="mt-6 divide-y divide-rule border-y border-rule">
          {industryVisits.map((j) => (
            <li key={j.slug} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
              <span className="label pt-1">{j.shortDate}</span>
              <span>
                <span className="font-medium">{j.company}</span>
                <span className="block text-sm text-muted">{j.summary}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="certificates" title="Certificates">
        <div className="space-y-12">
          {certificates.map((c) => (
            <CertificateCard key={c.slug} certificate={c} />
          ))}
        </div>
      </Section>
    </div>
  );
}
