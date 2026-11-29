import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { TiltCard } from "@/components/animations/tilt-card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";
import { ProjectIllustration } from "./project-illustration";

export function ProjectCard({
  project,
  className,
  large = false,
}: {
  project: Project;
  className?: string;
  large?: boolean;
}) {
  const extra = project.stack.length - 4;
  return (
    <TiltCard className={cn("group h-full rounded-3xl", className)} max={4}>
      <article className="relative flex h-full flex-col overflow-hidden rounded-3xl card-surface transition-colors duration-300 group-hover:border-border-strong">
        <div className="relative overflow-hidden border-b border-border bg-card-2/60">
          <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
          <div className={cn("relative mx-auto p-4 sm:p-6", large ? "max-w-[560px]" : "max-w-[460px]")}>
            <ProjectIllustration kind={project.illustration} title={project.title} />
          </div>
          <span className="absolute top-4 left-4">
            <Badge tone={project.kind === "Professional" ? "primary" : "secondary"}>{project.kind}</Badge>
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.12em] text-subtle uppercase">
            <span>{project.category}</span>
            <span aria-hidden>·</span>
            <span>{project.period}</span>
          </p>
          <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight">
            <Link
              prefetch
              href={`/projects/${project.slug}`}
              className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:outline-2 focus-visible:after:outline-ring"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{project.tagline}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
            {project.stack.slice(0, 4).map((s) => (
              <li key={s}>
                <Badge>{s}</Badge>
              </li>
            ))}
            {extra > 0 && (
              <li>
                <Badge>+{extra}</Badge>
              </li>
            )}
          </ul>
          <div className="mt-auto flex items-center justify-between pt-6 text-sm">
            <span className="text-subtle">
              {project.organisation ??
                (project.kind === "Professional" ? "Professional project" : "Personal project")}
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-accent-text">
              Case study
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </span>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
