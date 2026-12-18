import Link from "next/link";
import type { Project } from "@/lib/projects";
import Cover from "./Cover";
import ParallaxCover from "./ParallaxCover";
import SampleBadge from "./SampleBadge";

interface ProjectFeatureProps {
  project: Project;
  index: number;
  /** Wide layout for the lead project. */
  wide?: boolean;
}

// A large project tile: parallax cover, then title and details underneath.
export default function ProjectFeature({ project, index, wide = false }: ProjectFeatureProps) {
  return (
    <li data-reveal className={wide ? "md:col-span-2" : ""}>
      <article className="group relative rounded-3xl outline-0 outline-offset-8 outline-accent has-[:focus-visible]:outline-2">
        <div className="relative">
          <ParallaxCover
            className={`rounded-3xl transition-transform duration-500 ease-out group-hover:scale-[0.985] ${
              wide ? "aspect-[4/3] md:aspect-[21/9]" : "aspect-[4/3]"
            }`}
          >
            <Cover project={project} index={index} sizes={wide ? "(min-width: 1152px) 1100px, 100vw" : "(min-width: 768px) 540px, 100vw"} />
          </ParallaxCover>
          {/* Arrow badge: fades and slides in on hover. Opacity + transform only. */}
          <span
            aria-hidden="true"
            className="absolute right-5 top-5 flex h-12 w-12 translate-y-2 items-center justify-center rounded-full bg-bg text-xl opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
          >
            &nearr;
          </span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="text-3xl font-semibold tracking-tight md:text-5xl">
              {/* after:absolute after:inset-0 stretches this one link over the whole
                  tile: it is all clickable but screen readers hear one link. */}
              <Link
                href={`/work/${project.slug}`}
                className="outline-none after:absolute after:inset-0 after:content-['']"
              >
                {project.title}
              </Link>
            </h3>
            {project.sample && (
              <p className="mt-2">
                <SampleBadge />
              </p>
            )}
            <p className="mt-2 max-w-xl text-muted">{project.summary}</p>
          </div>
          <p className="label shrink-0 text-right leading-relaxed">
            {project.year}
            <br />
            {project.role.split(",")[0]}
          </p>
        </div>
      </article>
    </li>
  );
}
