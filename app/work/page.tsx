import type { Metadata } from "next";
import StatStrip from "@/components/StatStrip";
import WorkList from "@/components/WorkList";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects: dashboards, design systems and interactive sites.",
};

const tables = projects.reduce((sum, p) => sum + Number(p.metrics.find((m) => m.label === "Database tables")?.value ?? 0), 0);

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 md:px-8 md:pt-20">
      <h1 className="text-[clamp(3.5rem,12vw,9rem)] font-semibold leading-none tracking-[-0.045em]">Work</h1>
      <p className="mt-6 max-w-xl text-lg text-muted">
        A selection of recent projects. Open one to read the full case study.
      </p>
      <StatStrip
        className="mt-10"
        stats={[
          { value: String(projects.length), label: "Projects" },
          { value: String(new Set(projects.flatMap((p) => p.stack)).size), label: "Technologies used" },
          { value: String(tables), label: "Database tables designed" },
          { value: "2026", label: "Year built" },
        ]}
      />
      <WorkList projects={projects} />
    </div>
  );
}
