import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { Card } from "@/components/ui/Card";

type Props = {
  project: Project;
};

export function ProjectCard({ project }: Props) {
  return (
    <a href={project.href} className="group block">
      <Card className="overflow-hidden transition-all duration-500 ease-[var(--ease-subtle)] hover:-translate-y-1 group-hover:border-foreground/30">
        {project.image ? (
          <div className="relative aspect-[16/10] overflow-hidden bg-muted">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 560px"
              className="object-cover transition-transform duration-500 ease-[var(--ease-subtle)] group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        ) : null}

        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-[18px] font-semibold tracking-[-0.03em]">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {project.description}
              </p>
            </div>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground transition-all duration-300 ease-[var(--ease-subtle)] group-hover:bg-foreground group-hover:text-background">
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-[13px] text-muted-foreground">
            <span>{project.year}</span>
            <span>•</span>
            <span>{project.role}</span>
            <span>•</span>
            <span>{project.company} Company</span>
          </div>
        </div>
      </Card>
    </a>
  );
}
