import Link from "next/link";
import type { Project } from "@/lib/projects";
import Cover from "./Cover";
import SampleBadge from "./SampleBadge";

// One row of the work index: thumbnail, title, tags, year.
export default function ProjectRow({ project, index, hidden = false }: { project: Project; index: number; hidden?: boolean }) {
  return (
    <li data-reveal hidden={hidden} className="border-b border-rule">
      <article className="group relative grid items-center gap-5 py-7 outline-0 outline-offset-4 outline-accent has-[:focus-visible]:outline-2 md:grid-cols-[14rem_1fr_auto] md:gap-10">
        <div className="aspect-[16/10] overflow-hidden rounded-2xl">
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
            <Cover project={project} index={index} sizes="(min-width: 768px) 224px, 100vw" />
          </div>
        </div>
        <div className="transition-transform duration-300 ease-out md:group-hover:translate-x-2">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            <Link
              href={`/work/${project.slug}`}
              className="outline-none after:absolute after:inset-0 after:content-['']"
            >
              {project.title}
            </Link>
          </h2>
          <p className="mt-2 text-muted">{project.tagline}</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {project.stack.map((tech) => (
              <li key={tech} className="label">
                {tech}
              </li>
            ))}
          </ul>
        </div>
        <p className="label flex items-center gap-3 md:justify-end">
          {project.sample && <SampleBadge />}
          {project.year}
        </p>
      </article>
    </li>
  );
}
