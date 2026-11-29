import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, Calendar, Check, Layers } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Reveal } from "@/components/animations/reveal";
import { JsonLd } from "@/components/layout/json-ld";
import { PageHero } from "@/components/layout/page-hero";
import { PageSkeleton } from "@/components/layout/page-skeleton";
import { ProjectDiagram } from "@/components/projects/project-diagram";
import { ProjectIllustration } from "@/components/projects/project-illustration";
import { ShareButton } from "@/components/projects/share-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProject, projects } from "@/content/projects";
import { breadcrumbJsonLd, projectJsonLd } from "@/lib/seo";
import type { Project } from "@/types";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Project not found" };
  return {
    title: `${p.title} — case study`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: {
      type: "article",
      title: `${p.title} — case study`,
      description: p.summary,
      url: `/projects/${p.slug}`,
    },
  };
}

type SectionKey =
  | "features"
  | "problem"
  | "challenge"
  | "contribution"
  | "approach"
  | "security"
  | "tradeoffs"
  | "lessons"
  | "outcome"
  | "future";

const sectionTitles: Record<SectionKey | "overview" | "architecture" | "stack", string> = {
  overview: "Overview",
  features: "Key features",
  problem: "The problem",
  challenge: "Technical challenge",
  contribution: "My contribution",
  architecture: "Architecture",
  stack: "Technologies",
  approach: "Implementation approach",
  security: "Security considerations",
  tradeoffs: "Engineering trade-offs",
  lessons: "Lessons learned",
  outcome: "Outcome",
  future: "Future improvements",
};

function hasContent(v: unknown) {
  return Array.isArray(v) ? v.length > 0 : Boolean(v);
}

function List({ items, tone = "primary" }: { items: string[]; tone?: "primary" | "success" | "secondary" }) {
  const dot = tone === "success" ? "bg-success" : tone === "secondary" ? "bg-secondary" : "bg-accent-text";
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-[1.02rem] leading-relaxed text-muted">
          <span aria-hidden className={`mt-2.5 size-1.5 shrink-0 rounded-full ${dot}`} />
          {i}
        </li>
      ))}
    </ul>
  );
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton variant="project" />}>
      <CaseStudy params={params} />
    </Suspense>
  );
}

async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  const order: Array<keyof typeof sectionTitles> = [
    "overview",
    "features",
    "problem",
    "challenge",
    "contribution",
    "architecture",
    "stack",
    "approach",
    "security",
    "tradeoffs",
    "lessons",
    "outcome",
    "future",
  ];
  const present = order.filter((k) => {
    if (k === "stack") return p.stack.length > 0;
    return hasContent(p[k as keyof Project]);
  });

  const render = (k: keyof typeof sectionTitles) => {
    switch (k) {
      case "overview":
        return <p className="text-[1.1rem] leading-relaxed text-fg/90">{p.overview}</p>;
      case "problem":
      case "challenge":
        return <p className="text-[1.02rem] leading-relaxed text-muted">{p[k]}</p>;
      case "architecture":
        return p.architecture ? <ProjectDiagram diagram={p.architecture} /> : null;
      case "stack":
        return (
          <ul className="flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s} className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm text-fg">
                {s}
              </li>
            ))}
          </ul>
        );
      case "features":
        return (
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {(p.features ?? []).map((f) => (
              <li
                key={f}
                className="flex items-start gap-2.5 rounded-xl border border-border bg-card px-3.5 py-3 text-[0.95rem] text-fg"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-success-text" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        );
      case "outcome":
        return <List items={p.outcome ?? []} tone="success" />;
      case "security":
        return <List items={p.security ?? []} tone="secondary" />;
      default:
        return <List items={(p[k as keyof Project] as string[] | undefined) ?? []} />;
    }
  };

  return (
    <>
      <JsonLd
        data={[
          projectJsonLd(p),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: p.title, path: `/projects/${p.slug}` },
          ]),
        ]}
      />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: p.title }]}
        eyebrow={`${p.category} · ${p.kind}`}
        title={p.title}
        description={p.tagline}
      >
        <div className="enter mt-8 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: 300 }}>
          {p.links.map((l) => (
            <Button key={l.href} asChild size="md">
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label} <ArrowUpRight />
              </a>
            </Button>
          ))}
          <ShareButton title={p.title} />
        </div>
      </PageHero>

      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card-2/60">
            <div aria-hidden className="absolute inset-0 bg-grid opacity-70" />
            <div className="relative mx-auto max-w-3xl p-6 sm:p-10">
              <ProjectIllustration kind={p.illustration} title={p.title} />
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <dl className="grid grid-cols-2 gap-5 text-sm lg:grid-cols-1">
              <div>
                <dt className="flex items-center gap-1.5 font-mono text-[0.68rem] tracking-[0.14em] text-subtle uppercase">
                  <Calendar className="size-3.5" aria-hidden /> Period
                </dt>
                <dd className="mt-1 text-fg">{p.period}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 font-mono text-[0.68rem] tracking-[0.14em] text-subtle uppercase">
                  <Building2 className="size-3.5" aria-hidden /> Context
                </dt>
                <dd className="mt-1 text-fg">
                  {p.organisation ??
                    (p.kind === "Professional" ? "Professional project" : "Personal project")}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 font-mono text-[0.68rem] tracking-[0.14em] text-subtle uppercase">
                  <Layers className="size-3.5" aria-hidden /> Status
                </dt>
                <dd className="mt-1">
                  <Badge tone="success">{p.status}</Badge>
                </dd>
              </div>
            </dl>
            <nav aria-label="Case study sections" className="mt-8 hidden lg:block">
              <p className="font-mono text-[0.68rem] tracking-[0.14em] text-subtle uppercase">Contents</p>
              <ul className="mt-3 space-y-1.5 border-l border-border">
                {present.map((k) => (
                  <li key={k}>
                    <a
                      href={`#${k}`}
                      className="-ml-px block border-l border-transparent pl-4 text-[0.82rem] text-muted transition-colors hover:border-primary hover:text-fg"
                    >
                      {sectionTitles[k]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="min-w-0 space-y-14">
            {present.map((k, i) => (
              <Reveal key={k}>
                <section id={k} aria-labelledby={`${k}-title`} className="scroll-mt-28">
                  <h2
                    id={`${k}-title`}
                    className="flex items-baseline gap-3 font-display text-2xl font-semibold tracking-tight sm:text-[1.75rem]"
                  >
                    <span className="font-mono text-xs font-normal text-subtle">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {sectionTitles[k]}
                  </h2>
                  <div className="mt-5">{render(k)}</div>
                </section>
              </Reveal>
            ))}
          </article>
        </div>

        <nav
          aria-label="More projects"
          className="mt-20 grid gap-4 border-t border-border pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prev.slug}`}
            className="group rounded-2xl p-5 card-surface transition-colors hover:border-border-strong"
          >
            <span className="flex items-center gap-1.5 font-mono text-[0.68rem] tracking-[0.14em] text-subtle uppercase">
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden />{" "}
              Previous
            </span>
            <span className="mt-2 block font-display text-lg font-semibold">{prev.title}</span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="group rounded-2xl p-5 text-right card-surface transition-colors hover:border-border-strong"
          >
            <span className="flex items-center justify-end gap-1.5 font-mono text-[0.68rem] tracking-[0.14em] text-subtle uppercase">
              Next{" "}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
            <span className="mt-2 block font-display text-lg font-semibold">{next.title}</span>
          </Link>
        </nav>
      </div>
    </>
  );
}
