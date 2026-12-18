import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CoverArt from "@/components/CoverArt";
import ParallaxCover from "@/components/ParallaxCover";
import SampleBadge from "@/components/SampleBadge";
import UnderlineLink from "@/components/UnderlineLink";
import { getNeighbours, getProject, projects } from "@/lib/projects";

interface CaseStudyProps {
  // In Next 16, route params arrive as a Promise and must be awaited.
  params: Promise<{ slug: string }>;
}

// Pre-render one page per project at build time; unknown slugs become a 404.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.tagline } : {};
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  // The first screenshot is the big picture at the top; any others follow below.
  const cover = project.screenshots?.[0];
  const moreShots = project.screenshots?.slice(1) ?? [];

  const index = projects.findIndex((item) => item.slug === slug);
  const { next } = getNeighbours(slug);

  const sections = [
    { heading: "The challenge", body: project.challenge },
    { heading: "The approach", body: project.approach },
    { heading: "The result", body: project.result },
  ];

  return (
    <div className="mx-auto max-w-5xl px-5 pt-12 md:px-8 md:pt-20">
      <header>
        {project.sample && (
          <p className="mb-4">
            <SampleBadge />
          </p>
        )}
        <h1 className="text-[clamp(3rem,9vw,7rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
          {project.title}
        </h1>
        <p className="mt-6 max-w-2xl text-xl text-muted md:text-2xl">{project.tagline}</p>
      </header>

      <dl className="mt-12 grid gap-6 border-y border-rule py-6 sm:grid-cols-3">
        <div>
          <dt className="label">Role</dt>
          <dd className="mt-1">{project.role}</dd>
        </div>
        <div>
          <dt className="label">Year</dt>
          <dd className="mt-1">{project.year}</dd>
        </div>
        <div>
          <dt className="label">Built with</dt>
          <dd className="mt-1">{project.stack.join(", ")}</dd>
        </div>
      </dl>

      {cover ? (
        <figure className="mt-12">
          <a
            href={cover.src}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-3xl border border-rule bg-surface"
            aria-label={`Open full size: ${cover.caption} (opens in a new tab)`}
          >
            <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} priority sizes="(min-width: 1024px) 1024px, 100vw" className="h-auto w-full" />
          </a>
          <figcaption className="label mt-3">{cover.caption}</figcaption>
        </figure>
      ) : (
        <ParallaxCover className="mt-12 aspect-[4/3] rounded-3xl md:aspect-[21/9]">
          <CoverArt title={project.title} colors={project.colors} variant={index} />
        </ParallaxCover>
      )}

      {moreShots.length > 0 && (
        <section aria-labelledby="screenshots-heading" className="mt-20">
          <h2 id="screenshots-heading" className="text-2xl font-semibold tracking-tight">
            More screenshots
          </h2>
          <div className="mt-6 space-y-8">
            {moreShots.map((shot) => (
              <figure key={shot.src}>
                <a
                  href={shot.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-2xl border border-rule"
                  aria-label={`Open full size: ${shot.caption} (opens in a new tab)`}
                >
                  <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(min-width: 1024px) 1024px, 100vw" className="h-auto w-full" />
                </a>
                <figcaption className="label mt-3">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <div className="mt-20 space-y-16">
        {sections.map((section) => (
          <section key={section.heading} className="grid gap-4 md:grid-cols-[14rem_1fr] md:gap-10">
            <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
            <p className="max-w-2xl text-lg leading-relaxed">{section.body}</p>
          </section>
        ))}
      </div>

      {project.repo && (
        <p className="mt-12 text-lg">
          <UnderlineLink href={project.repo}>View the source code on GitHub &rarr;</UnderlineLink>
        </p>
      )}

      <ul className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-rule bg-rule sm:grid-cols-3">
        {project.metrics.map((metric) => (
          <li key={metric.label} className="bg-bg p-8">
            <p className="text-5xl font-semibold tracking-tight text-accent">{metric.value}</p>
            <p className="label mt-3">{metric.label}</p>
          </li>
        ))}
      </ul>

      <nav aria-label="Next project" className="mt-24 border-t border-rule pt-10">
        {next ? (
          <Link href={`/work/${next.slug}`} className="group block">
            <span className="label">Next project</span>
            <span className="mt-2 block text-[clamp(2.4rem,7vw,5.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] transition-colors duration-300 group-hover:text-accent">
              {next.title} <span aria-hidden="true">&rarr;</span>
            </span>
          </Link>
        ) : (
          <Link href="/work" className="group block">
            <span className="label">That&apos;s the last one</span>
            <span className="mt-2 block text-[clamp(2.4rem,7vw,5.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] transition-colors duration-300 group-hover:text-accent">
              Back to all work <span aria-hidden="true">&rarr;</span>
            </span>
          </Link>
        )}
      </nav>
    </div>
  );
}
