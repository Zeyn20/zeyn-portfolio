import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

/**
 * Sección de proyectos destacados en el home.
 * Lee de FEATURED_PROJECTS en constants.ts.
 */
export function FeaturedProjects() {
  return (
    <Container size="lg" as="section" className="py-16 md:py-24">
      {/* Encabezado de sección */}
      <div className="mb-12 flex items-end justify-between">
        <div>
          <p className="mb-2 font-mono text-sm text-muted-fg">
            01 / proyectos
          </p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Trabajo seleccionado
          </h2>
        </div>
        <Link
          href="/proyectos"
          className="hidden items-center gap-1 text-sm text-muted-fg transition-colors hover:text-fg sm:inline-flex"
        >
          Ver todos
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Grid de proyectos */}
      <div className="grid gap-4 md:grid-cols-2">
        {FEATURED_PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Container>
  );
}

interface ProjectCardProps {
  project: (typeof FEATURED_PROJECTS)[number];
}

/**
 * Card individual de proyecto.
 * Click en cualquier parte va al case study completo.
 */
function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={project.href}
      className={cn(
        "group relative flex flex-col rounded-lg border border-border p-6",
        "transition-all hover:border-accent/50 hover:bg-muted/30"
      )}
    >
      {/* Header: status + arrow */}
      <div className="mb-4 flex items-start justify-between">
        <Badge variant="muted">{project.status}</Badge>
        <ArrowUpRight
          className={cn(
            "h-4 w-4 text-muted-fg transition-all",
            "group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          )}
        />
      </div>

      {/* Title + subtitle */}
      <h3 className="text-xl font-semibold tracking-tight">
        {project.title}
      </h3>
      <p className="mt-1 text-sm text-muted-fg">{project.subtitle}</p>

      {/* Description */}
      <p className="mt-4 flex-1 text-pretty text-sm leading-relaxed text-muted-fg">
        {project.description}
      </p>

      {/* Tags */}
      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted-fg"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}