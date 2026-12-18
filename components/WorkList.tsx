"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import ProjectRow from "./ProjectRow";
import type { Project } from "@/lib/projects";

const DB = ["MySQL", "MariaDB", "SQLite"];

const FILTERS: { label: string; test: (p: Project) => boolean }[] = [
  { label: "All", test: () => true },
  { label: "Full-stack", test: (p) => p.role.toLowerCase().includes("full-stack") },
  { label: "Database", test: (p) => p.stack.some((t) => DB.includes(t)) },
  { label: "Machine learning", test: (p) => p.stack.includes("scikit-learn") },
];

// Filter chips above the project list. Rows are hidden, not removed, so the
// scroll-reveal animation never has to run again.
export default function WorkList({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const filter = FILTERS[active];

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mt-10 flex flex-wrap gap-2">
        {FILTERS.map((f, i) => {
          const count = projects.filter(f.test).length;
          const on = i === active;
          return (
            <button
              key={f.label}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(i)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors duration-200 ${
                on ? "border-ink bg-ink text-bg" : "glass border-rule hover:border-ink"
              }`}
            >
              {f.label} <span className={on ? "opacity-70" : "text-muted"}>{count}</span>
            </button>
          );
        })}
      </div>
      <Reveal className="mt-8 border-t border-rule">
        {projects.map((project, index) => (
          <ProjectRow key={project.slug} project={project} index={index} hidden={!filter.test(project)} />
        ))}
      </Reveal>
    </>
  );
}
