"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ExperienceEntry } from "@/types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface TimelineEntry extends ExperienceEntry {
  period: string;
  duration: string;
  projectLinks: { slug: string; title: string }[];
}

export function ExperienceTimeline({ entries }: { entries: TimelineEntry[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string | null>(entries[0]?.id ?? null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".timeline-progress",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
          },
        );
        gsap.utils.toArray<HTMLElement>(".timeline-dot").forEach((dot) => {
          gsap.fromTo(
            dot,
            { scale: 0.4, opacity: 0.3 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              ease: "back.out(2)",
              scrollTrigger: { trigger: dot, start: "top 72%", toggleActions: "play none none reverse" },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      <div
        aria-hidden
        className="absolute top-2 bottom-2 left-[15px] w-px bg-border-strong md:left-[calc(12rem+15px)]"
      />
      <div
        aria-hidden
        className="timeline-progress absolute top-2 bottom-2 left-[15px] w-px origin-top bg-gradient-to-b from-primary via-secondary to-success md:left-[calc(12rem+15px)]"
      />
      <ol className="space-y-10">
        {entries.map((e) => {
          const isOpen = open === e.id;
          return (
            <li key={e.id} className="relative grid gap-4 pl-12 md:grid-cols-[12rem_1fr] md:gap-0 md:pl-0">
              <div className="md:pt-5 md:pr-10 md:text-right">
                <p className="font-mono text-xs text-accent-text">{e.period}</p>
                <p className="mt-1 font-mono text-[0.7rem] text-subtle">{e.duration}</p>
              </div>
              <span
                aria-hidden
                className={cn(
                  "timeline-dot absolute top-5 left-0 grid size-[31px] place-items-center rounded-full border border-border-strong bg-bg md:left-[12rem]",
                )}
              >
                <span
                  className={cn(
                    "size-2.5 rounded-full",
                    e.end === null ? "bg-success" : e.kind === "training" ? "bg-secondary" : "bg-primary",
                  )}
                />
                {e.end === null && (
                  <span className="absolute inset-1.5 animate-pulse-ring rounded-full bg-success/40" />
                )}
              </span>

              <div className="md:pl-12">
                <article className="overflow-hidden rounded-2xl card-surface transition-colors hover:border-border-strong">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : e.id)}
                    aria-expanded={isOpen}
                    aria-controls={`exp-${e.id}`}
                    className="flex w-full items-start gap-4 p-5 text-left sm:p-6"
                  >
                    <span
                      aria-hidden
                      className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-gradient-to-br from-card-2 to-card font-display text-sm font-semibold text-accent-text"
                    >
                      {e.monogram}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-lg font-semibold tracking-tight text-fg sm:text-xl">
                          {e.role}
                        </span>
                        {e.end === null && <Badge tone="success">Current</Badge>}
                        {e.kind === "training" && <Badge tone="secondary">Training</Badge>}
                      </span>
                      <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                        <span className="font-medium text-fg/90">{e.company}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3.5" aria-hidden /> {e.location}
                        </span>
                      </span>
                      <span className="mt-3 block text-[0.92rem] leading-relaxed text-muted">
                        {e.summary}
                      </span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "mt-1 size-5 shrink-0 text-subtle transition-transform duration-300",
                        isOpen && "rotate-180",
                      )}
                      aria-hidden
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`exp-${e.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-6 border-t border-border px-5 pt-5 pb-6 sm:px-6 lg:grid-cols-2">
                          <div>
                            <h4 className="font-mono text-[0.7rem] tracking-[0.14em] text-subtle uppercase">
                              Responsibilities
                            </h4>
                            <ul className="mt-3 space-y-2.5">
                              {e.responsibilities.map((r) => (
                                <li key={r} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                                  <span
                                    aria-hidden
                                    className="mt-2 size-1 shrink-0 rounded-full bg-accent-text"
                                  />
                                  {r}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-mono text-[0.7rem] tracking-[0.14em] text-subtle uppercase">
                              Highlights
                            </h4>
                            <ul className="mt-3 space-y-2.5">
                              {e.achievements.map((r) => (
                                <li key={r} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                                  <span
                                    aria-hidden
                                    className="mt-2 size-1 shrink-0 rounded-full bg-success"
                                  />
                                  {r}
                                </li>
                              ))}
                            </ul>
                            {e.projectLinks.length > 0 && (
                              <p className="mt-4 text-sm text-muted">
                                Projects:{" "}
                                {e.projectLinks.map((p, i) => (
                                  <span key={p.slug}>
                                    {i > 0 && " · "}
                                    <Link
                                      href={`/projects/${p.slug}`}
                                      className="text-accent-text underline-offset-4 hover:underline"
                                    >
                                      {p.title}
                                    </Link>
                                  </span>
                                ))}
                              </p>
                            )}
                          </div>
                          <ul className="flex flex-wrap gap-1.5 lg:col-span-2" aria-label="Technologies">
                            {e.stack.map((s) => (
                              <li key={s}>
                                <Badge>{s}</Badge>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
