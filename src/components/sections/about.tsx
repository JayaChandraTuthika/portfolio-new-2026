import { Compass, Gauge, Layers, MessagesSquare, PenTool, Plug, Sparkles, Target } from "lucide-react";
import Image from "next/image";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";
import { SpotlightPanel, TiltCard } from "@/components/animations/tilt-card";
import { SectionHeading } from "@/components/layout/section-heading";
import { Terminal, type TerminalData } from "@/components/terminal/terminal";
import { Monogram } from "@/components/ui/monogram";
import { experience, profile, skillCategories } from "@/config/portfolio";
import { siteConfig } from "@/config/site";
import { projects } from "@/content/projects";
import { cn, formatYearMonth } from "@/lib/utils";

const strengthIcons = [PenTool, Layers, Plug, Gauge, MessagesSquare, Sparkles];

function terminalData(): TerminalData {
  return {
    name: siteConfig.name,
    role: profile.currentRole.title,
    company: profile.currentRole.company,
    stack: [...profile.coreStack],
    mission: profile.mission,
    experience: experience.map(
      (e) =>
        `${formatYearMonth(e.start)} → ${formatYearMonth(e.end)}  ${e.role.split(" · ")[0]} @ ${e.company}`,
    ),
    projects: projects.map((p) => `${p.title.padEnd(26)} ${p.category}`),
    education: [
      "B.Tech, Mechanical Engineering — SRKR Engineering College (2015–2019)",
      "Industry-Ready Certification, MERN — NxtWave (2022–2023)",
    ],
    email: siteConfig.email,
    links: siteConfig.socials
      .filter((s) => s.id !== "email")
      .map((s) => `${s.label.toLowerCase().padEnd(8)}${s.href}`),
    hobbies: [...profile.about.hobbies],
    languages: [...profile.about.languages],
    location: `${siteConfig.location.display} (${siteConfig.location.coordinates})`,
  };
}

function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <SpotlightPanel className={cn("h-full overflow-hidden rounded-2xl p-6 card-surface", className)}>
      {children}
    </SpotlightPanel>
  );
}

function CardLabel({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.14em] text-subtle uppercase">
      <Icon className="size-3.5 text-accent-text" aria-hidden />
      {children}
    </p>
  );
}

export function ProfileCard() {
  const rows = [
    ["Based in", siteConfig.location.display],
    ["Coords", siteConfig.location.coordinates],
    ["Current", `${profile.currentRole.title}, ${profile.currentRole.company}`],
    ["Speaks", profile.about.languages.join(" · ")],
  ];
  return (
    <TiltCard className="border-beam rounded-3xl" max={5}>
      <div className="overflow-hidden rounded-3xl card-surface">
        <div className="flex items-center justify-between border-b border-border px-5 py-3 font-mono text-[0.68rem] text-subtle">
          <span>profile.card</span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-success" /> online
          </span>
        </div>
        <div className="relative aspect-[5/4] overflow-hidden bg-card-2">
          {siteConfig.portrait ? (
            <Image
              src={siteConfig.portrait.src}
              alt={siteConfig.portrait.alt}
              fill
              sizes="(min-width: 1024px) 420px, 100vw"
              className="object-cover"
            />
          ) : (
            <>
              <div aria-hidden className="absolute inset-0 bg-grid opacity-70" />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(60% 60% at 30% 30%, var(--glow-1), transparent 70%), radial-gradient(50% 50% at 75% 70%, var(--glow-2), transparent 70%)",
                }}
              />
              <div className="absolute inset-0 grid place-items-center">
                <div className="relative">
                  <Monogram
                    className="size-32 drop-shadow-[0_20px_40px_var(--glow-1)] sm:size-36"
                    title={`${siteConfig.name} monogram`}
                  />
                  <span className="absolute top-2 -right-24 hidden rounded-md border border-border bg-bg-elevated/80 px-2 py-1 font-mono text-[0.65rem] text-muted backdrop-blur sm:block">
                    &lt;Jayachandra /&gt;
                  </span>
                  <span className="absolute bottom-3 -left-20 hidden rounded-md border border-border bg-bg-elevated/80 px-2 py-1 font-mono text-[0.65rem] text-muted backdrop-blur sm:block">
                    {"{ fullStack: true }"}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="p-5">
          <p className="font-display text-xl font-semibold tracking-tight">{siteConfig.name}</p>
          <p className="mt-0.5 text-sm text-muted">{siteConfig.role}</p>
          <dl className="mt-5 space-y-2.5 border-t border-dashed border-border-strong pt-4 text-sm">
            {rows.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4">
                <dt className="font-mono text-[0.7rem] tracking-wider text-subtle uppercase">{k}</dt>
                <dd className="text-right text-fg">{v}</dd>
              </div>
            ))}
          </dl>
          <div aria-hidden className="mt-5 flex h-7 items-end gap-[3px] opacity-60">
            {Array.from({ length: 42 }, (_, i) => (
              <span
                key={i}
                className="w-[3px] bg-fg"
                style={{ height: `${30 + ((i * 37) % 70)}%`, opacity: i % 5 === 0 ? 0.35 : 0.8 }}
              />
            ))}
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

export function About({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const a = profile.about;
  const skillCount = skillCategories.reduce((n, c) => n + c.items.length, 0);
  return (
    <section id="about" aria-label="About" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          as={headingAs}
          index="01"
          tag="About"
          title="Engineer of the details you feel, not just the ones you see."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <ProfileCard />
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-display text-2xl leading-snug tracking-tight text-fg sm:text-[1.7rem]">
                {a.intro}
              </p>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{a.body}</p>
            </Reveal>

            <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2">
              <RevealItem className="sm:col-span-2">
                <Card>
                  <CardLabel icon={Compass}>Career journey</CardLabel>
                  <ol className="relative mt-6 grid gap-6 sm:grid-cols-4 sm:gap-4">
                    <span
                      aria-hidden
                      className="absolute top-2 left-[7px] h-[calc(100%-1rem)] w-px bg-gradient-to-b from-primary via-secondary to-success sm:top-[7px] sm:left-0 sm:h-px sm:w-full sm:bg-gradient-to-r"
                    />
                    {a.journey.map((j, i) => (
                      <li key={j.year} className="relative pl-7 sm:pt-7 sm:pl-0">
                        <span
                          aria-hidden
                          className={cn(
                            "absolute top-0.5 left-0 size-[15px] rounded-full border-2 border-bg sm:top-0",
                            i === a.journey.length - 1 ? "bg-success" : "bg-primary",
                          )}
                        />
                        <p className="font-mono text-xs text-accent-text">{j.year}</p>
                        <p className="mt-1 text-sm font-semibold text-fg">{j.title}</p>
                        <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">{j.text}</p>
                      </li>
                    ))}
                  </ol>
                </Card>
              </RevealItem>

              <RevealItem>
                <Card>
                  <CardLabel icon={Sparkles}>Engineering philosophy</CardLabel>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-fg">{a.philosophy}</p>
                </Card>
              </RevealItem>

              <RevealItem>
                <Card>
                  <CardLabel icon={Layers}>How I solve problems</CardLabel>
                  <ol className="mt-4 space-y-2.5">
                    {a.approach.map((s, i) => (
                      <li key={s.step} className="flex gap-3 text-sm">
                        <span className="font-mono text-xs text-secondary-text">0{i + 1}</span>
                        <span>
                          <span className="font-medium text-fg">{s.step}.</span>{" "}
                          <span className="text-muted">{s.text}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </Card>
              </RevealItem>

              <RevealItem>
                <Card>
                  <CardLabel icon={Target}>Current focus</CardLabel>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-fg">{a.focus}</p>
                  <p className="mt-5 font-mono text-[0.7rem] tracking-[0.14em] text-subtle uppercase">Next</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{a.goals}</p>
                </Card>
              </RevealItem>

              <RevealItem>
                <Card>
                  <CardLabel icon={Compass}>Technical interests</CardLabel>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {a.interests.map((t) => (
                      <li
                        key={t}
                        className="rounded-lg border border-border bg-card-2 px-2.5 py-1.5 text-[0.8rem] text-fg"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-sm text-muted">
                    <span className="font-display text-2xl font-semibold text-fg">{skillCount}</span> tools
                    &amp; technologies across the stack.
                  </p>
                </Card>
              </RevealItem>

              <RevealItem className="sm:col-span-2">
                <Card>
                  <CardLabel icon={Gauge}>Core strengths</CardLabel>
                  <ul className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                    {a.strengths.map((s, i) => {
                      const Icon = strengthIcons[i % strengthIcons.length];
                      return (
                        <li key={s.title} className="group flex gap-3">
                          <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-card-2 text-accent-text transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                            <Icon className="size-4" aria-hidden />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-fg">{s.title}</span>
                            <span className="mt-0.5 block text-[0.8rem] leading-relaxed text-muted">
                              {s.text}
                            </span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </Card>
              </RevealItem>

              <RevealItem className="sm:col-span-2">
                <Terminal data={terminalData()} className="h-80" />
              </RevealItem>

              <RevealItem className="sm:col-span-2">
                <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-mono text-[0.7rem] tracking-[0.14em] text-subtle uppercase">
                    Off the keyboard
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {a.hobbies.map((h) => (
                      <li key={h} className="rounded-full border border-border px-3 py-1 text-sm text-muted">
                        {h}
                      </li>
                    ))}
                  </ul>
                </Card>
              </RevealItem>
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
