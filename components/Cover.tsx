import Image from "next/image";
import type { Project } from "@/lib/projects";
import CoverArt from "./CoverArt";

// The picture for a project tile: its first screenshot if it has one,
// otherwise the generated cover art. Fills whatever box it is placed in.
export default function Cover({ project, index, sizes }: { project: Project; index: number; sizes: string }) {
  const shot = project.screenshots?.[0];
  if (!shot) return <CoverArt title={project.title} colors={project.colors} variant={index} />;

  return (
    <div className="relative h-full w-full bg-surface">
      <Image src={shot.src} alt={shot.alt} fill sizes={sizes} className="object-cover object-top" />
    </div>
  );
}
