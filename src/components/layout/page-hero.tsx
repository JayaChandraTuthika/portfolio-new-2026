import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { GridBackdrop } from "@/components/animations/backgrounds";
import { cn } from "@/lib/utils";

/** Header for dedicated sub-pages, with breadcrumbs. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow?: string;
  title: string;
  description?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("relative isolate overflow-hidden pt-32 pb-12 sm:pt-40", className)}>
      <GridBackdrop className="opacity-70" />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-80 bg-gradient-to-b from-primary/[0.07] to-transparent"
      />
      <div className="container-page">
        <nav aria-label="Breadcrumb" className="enter" style={{ ["--d" as string]: 0 }}>
          <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-subtle">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3" aria-hidden />}
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-fg">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-muted">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && (
          <p className="enter mt-8 font-mono text-xs text-accent-text" style={{ ["--d" as string]: 80 }}>
            {eyebrow}
          </p>
        )}
        <h1
          className="enter mt-4 max-w-4xl font-display text-4xl leading-[1.04] font-semibold tracking-[-0.04em] sm:text-6xl"
          style={{ ["--d" as string]: 140 }}
        >
          {title}
        </h1>
        {description && (
          <div
            className="enter mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
            style={{ ["--d" as string]: 220 }}
          >
            {description}
          </div>
        )}
        {children}
      </div>
    </header>
  );
}
