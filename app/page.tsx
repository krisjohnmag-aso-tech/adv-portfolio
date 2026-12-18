import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import ProjectFeature from "@/components/ProjectFeature";
import ButtonLink from "@/components/ButtonLink";
import UnderlineLink from "@/components/UnderlineLink";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function HomePage() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <Hero />

      <section aria-labelledby="work-heading" className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 id="work-heading" className="text-4xl font-semibold tracking-tight md:text-6xl">
            Selected work
          </h2>
          <UnderlineLink href="/work" className="shrink-0 text-sm">
            All projects &rarr;
          </UnderlineLink>
        </div>
        <Reveal className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectFeature key={project.slug} project={project} index={index} wide={index === 0} />
          ))}
        </Reveal>
      </section>

      <section aria-labelledby="about-heading" className="mx-auto max-w-6xl px-5 pt-32 md:px-8">
        <div className="grid gap-8 border-t border-rule pt-10 md:grid-cols-[14rem_1fr] md:gap-10">
          <h2 id="about-heading" className="label pt-2">
            About
          </h2>
          <div>
            <p className="max-w-3xl text-2xl font-medium leading-snug tracking-tight md:text-4xl">
              {site.about[0]}
            </p>
            <div className="mt-8">
              <ButtonLink href="/about" variant="ghost">
                More about me &rarr;
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="cta-heading" className="mx-auto max-w-6xl px-5 pt-32 md:px-8">
        <h2
          id="cta-heading"
          className="max-w-4xl text-[clamp(2.6rem,8vw,6.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]"
        >
          Let&apos;s make something <span className="text-accent">good</span> together.
        </h2>
        <div className="mt-10">
          <ButtonLink href="/resume">See my resume &rarr;</ButtonLink>
        </div>
      </section>
    </>
  );
}
