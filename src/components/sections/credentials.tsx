import { BadgeCheck, ExternalLink, GraduationCap, Milestone as MilestoneIcon, Sprout } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";
import { TiltCard } from "@/components/animations/tilt-card";
import { SectionHeading } from "@/components/layout/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { certifications, education, learning, milestones } from "@/config/portfolio";
import { formatYearMonth } from "@/lib/utils";

export function Credentials() {
  const earned = certifications.filter((c) => c.status === "earned");
  const inProgress = certifications.filter((c) => c.status === "in-progress");

  return (
    <section
      id="certifications"
      aria-label="Certifications and education"
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <div className="container-page">
        <SectionHeading
          index="06"
          tag="Credentials"
          title="Certified, educated, still learning."
          description="Verifiable credentials, formal education and the milestones that got me here."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h3 className="flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.14em] text-subtle uppercase">
                <BadgeCheck className="size-3.5 text-success-text" aria-hidden /> Earned certifications
              </h3>
              <div className="mt-4 grid gap-4">
                {earned.map((c) => (
                  <Reveal key={c.name}>
                    <TiltCard className="border-beam rounded-2xl" max={3}>
                      <article className="relative overflow-hidden rounded-2xl p-6 card-surface sm:p-7">
                        <div
                          aria-hidden
                          className="absolute -top-10 -right-10 size-40 rounded-full bg-success/10 blur-2xl"
                        />
                        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
                          <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-success/30 bg-success/10 text-success-text">
                            <BadgeCheck className="size-7" aria-hidden />
                          </span>
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <Badge tone="success">Earned</Badge>
                              {c.period && <Badge>{c.period}</Badge>}
                            </div>
                            <h4 className="mt-3 font-display text-xl leading-snug font-semibold tracking-tight">
                              {c.name}
                            </h4>
                            <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                              {c.credentialId && (
                                <div>
                                  <dt className="font-mono text-[0.65rem] tracking-wider text-subtle uppercase">
                                    Credential ID
                                  </dt>
                                  <dd className="mt-0.5 font-mono text-fg">{c.credentialId}</dd>
                                </div>
                              )}
                              {c.issued && (
                                <div>
                                  <dt className="font-mono text-[0.65rem] tracking-wider text-subtle uppercase">
                                    Issued
                                  </dt>
                                  <dd className="mt-0.5 text-fg">{c.issued}</dd>
                                </div>
                              )}
                              {c.expires !== undefined && (
                                <div>
                                  <dt className="font-mono text-[0.65rem] tracking-wider text-subtle uppercase">
                                    Expires
                                  </dt>
                                  <dd className="mt-0.5 text-fg">{c.expires ?? "No expiry"}</dd>
                                </div>
                              )}
                            </dl>
                            {c.url && (
                              <Button asChild variant="outline" size="sm" className="mt-5">
                                <a href={c.url} target="_blank" rel="noopener noreferrer">
                                  Verify credential <ExternalLink />
                                </a>
                              </Button>
                            )}
                          </div>
                        </div>
                      </article>
                    </TiltCard>
                  </Reveal>
                ))}
              </div>
            </div>

            {(inProgress.length > 0 || learning.length > 0) && (
              <div>
                <h3 className="flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.14em] text-subtle uppercase">
                  <Sprout className="size-3.5 text-secondary-text" aria-hidden /> Currently learning
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {inProgress.map((c) => (
                    <li key={c.name} className="rounded-xl p-4 card-surface">
                      <Badge tone="secondary">In progress</Badge>
                      <p className="mt-2 text-sm font-medium">{c.name}</p>
                      <p className="text-xs text-muted">{c.issuer}</p>
                    </li>
                  ))}
                  {learning.map((l) => (
                    <li key={l.name} className="rounded-xl p-4 card-surface">
                      <Badge tone="secondary">Learning</Badge>
                      <p className="mt-2 text-sm font-medium">{l.name}</p>
                      <p className="text-xs text-muted">{l.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h3 className="flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.14em] text-subtle uppercase">
                <GraduationCap className="size-3.5 text-accent-text" aria-hidden /> Education
              </h3>
              <RevealGroup className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {education.map((ed) => (
                  <RevealItem
                    key={ed.qualification}
                    className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div>
                      <p className="font-medium text-fg">{ed.qualification}</p>
                      <p className="mt-0.5 text-sm text-muted">{ed.institution}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 font-mono text-xs text-subtle">
                      <span>{ed.period}</span>
                      {ed.grade && <Badge>{ed.grade}</Badge>}
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl p-6 card-surface sm:p-7 lg:sticky lg:top-28">
              <h3 className="flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.14em] text-subtle uppercase">
                <MilestoneIcon className="size-3.5 text-accent-text" aria-hidden /> Milestones
              </h3>
              <div className="relative mt-6">
                <span
                  aria-hidden
                  className="absolute top-2 bottom-2 left-[5px] w-px bg-gradient-to-b from-primary via-secondary to-success"
                />
                <RevealGroup as="ol" className="space-y-6">
                  {[...milestones].reverse().map((m, i) => (
                    <RevealItem as="li" key={m.date + m.title} className="relative pl-7">
                      <span
                        aria-hidden
                        className={`absolute top-1.5 left-0 size-[11px] rounded-full border-2 border-bg-elevated ${i === 0 ? "bg-success" : "bg-primary"}`}
                      />
                      <p className="font-mono text-[0.7rem] text-accent-text">{formatYearMonth(m.date)}</p>
                      <p className="mt-0.5 text-sm font-semibold text-fg">{m.title}</p>
                      <p className="mt-0.5 text-[0.8rem] text-muted">{m.detail}</p>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
