import { Reveal } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/layout/section-heading";
import { experience } from "@/config/portfolio";
import { projects } from "@/content/projects";
import { getCurrentYearMonth } from "@/lib/experience";
import { formatDuration, formatYearMonth, monthsBetween } from "@/lib/utils";
import { ExperienceTimeline, type TimelineEntry } from "./experience-timeline";

export async function Experience({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const now = await getCurrentYearMonth();
  const entries: TimelineEntry[] = experience.map((e) => ({
    ...e,
    period: `${formatYearMonth(e.start)} — ${formatYearMonth(e.end)}`,
    duration: formatDuration(monthsBetween(e.start, e.end ?? now)),
    projectLinks: (e.projects ?? []).flatMap((slug) => {
      const p = projects.find((x) => x.slug === slug);
      return p ? [{ slug: p.slug, title: p.title }] : [];
    }),
  }));

  return (
    <section id="experience" aria-label="Experience" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              as={headingAs}
              index="02"
              tag="Experience"
              title="Where I've built things."
              description="Two product startups and an intensive full-stack programme — each one widening the stack I can work across."
            />
            <Reveal delay={0.2}>
              <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-border pt-6">
                <div>
                  <dt className="font-mono text-[0.7rem] tracking-[0.14em] text-subtle uppercase">Now</dt>
                  <dd className="mt-1.5 text-sm font-medium text-fg">{experience[0].company}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.7rem] tracking-[0.14em] text-subtle uppercase">Since</dt>
                  <dd className="mt-1.5 text-sm font-medium text-fg">
                    {formatYearMonth(experience[0].start)}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-8">
          <ExperienceTimeline entries={entries} />
        </div>
      </div>
    </section>
  );
}
