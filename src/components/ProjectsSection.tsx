import type { Project } from "@/types/portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";

type Props = {
  projects: Project[];
};

export function ProjectsSection({ projects }: Props) {
  return (
    <section id="projects">
      <SectionHeader label="Selected Projects" />
        <div className="grid gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
    </section>
  );
}
