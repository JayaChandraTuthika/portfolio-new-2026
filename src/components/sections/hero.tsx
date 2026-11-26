import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { Aurora, GridBackdrop } from "@/components/animations/backgrounds";
import { InspectorFrame } from "@/components/animations/inspector-frame";
import { Magnetic } from "@/components/animations/magnetic";
import { RotatingText } from "@/components/animations/rotating-text";
import { HeroVisual } from "@/components/three/hero-visual";
import { StackIllustration } from "@/components/three/stack-illustration";
import { Button } from "@/components/ui/button";
import { HashLink } from "@/components/ui/hash-link";
import { SocialIcon } from "@/components/ui/social-icon";
import { profile } from "@/config/portfolio";
import { siteConfig } from "@/config/site";

const d = (ms: number) => ({ ["--d" as string]: ms }) as React.CSSProperties;

export function Hero() {
  let wordIndex = 0;
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-36"
    >
      <Aurora />
      <GridBackdrop className="opacity-80" />

      <div className="relative container-page grid items-center gap-x-10 gap-y-14 pb-16 lg:min-h-[calc(100svh-9rem)] lg:grid-cols-12 lg:pb-24">
        <div className="lg:col-span-7">
          <div className="enter flex flex-wrap items-center gap-2.5" style={d(0)}>
            <span className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[0.7rem] text-muted glass">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-success" />
                <span className="relative size-2 rounded-full bg-success" />
              </span>
              {profile.currentRole.title} @ {profile.currentRole.company}
            </span>
            {siteConfig.availability.show && (
              <span className="inline-flex items-center rounded-full border border-success/30 bg-success/10 px-3 py-1.5 font-mono text-[0.7rem] text-success-text">
                {siteConfig.availability.label}
              </span>
            )}
          </div>

          <p className="enter mt-7 text-base text-muted sm:text-lg" style={d(120)}>
            Hi, I&apos;m <span className="font-medium text-fg">{siteConfig.name}</span> —
          </p>

          <InspectorFrame label="h1 · Space Grotesk" className="mt-4 md:mt-10" delay={1100}>
            <h1
              id="hero-title"
              className="font-display text-[2.55rem] leading-[1.02] font-semibold tracking-[-0.045em] min-[420px]:text-5xl md:text-6xl lg:text-[3.3rem] xl:text-[3.95rem] 2xl:text-[4.4rem]"
            >
              {profile.headline.map((line, li) => {
                const words = line.split(" ");
                return (
                  <span key={line} className="block">
                    {words.map((word, wi) => {
                      const delay = 220 + wordIndex++ * 70;
                      return (
                        <span key={word}>
                          <span
                            className={`enter-word ${li === profile.headline.length - 1 ? "text-gradient" : ""}`}
                            style={d(delay)}
                          >
                            {word}
                          </span>
                          {/* Real spaces keep the heading readable for screen readers and search engines. */}
                          {wi < words.length - 1 || li < profile.headline.length - 1 ? " " : ""}
                        </span>
                      );
                    })}
                  </span>
                );
              })}
            </h1>
          </InspectorFrame>

          <p
            className="enter mt-8 flex flex-wrap items-center gap-x-2 font-mono text-sm sm:text-[0.95rem]"
            style={d(850)}
          >
            <span className="text-subtle">~/whoami $</span>
            <span className="text-secondary-text">
              <RotatingText items={profile.roles} />
            </span>
            <span aria-hidden className="animate-caret text-secondary-text">
              ▍
            </span>
          </p>

          <p className="enter mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg" style={d(950)}>
            {profile.summary}
          </p>

          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={d(1050)}>
            <Magnetic>
              <Button asChild variant="gradient" size="lg">
                <HashLink href="/#projects">
                  View my work <ArrowRight />
                </HashLink>
              </Button>
            </Magnetic>
            <Button asChild variant="outline" size="lg">
              <a href={siteConfig.resume.href} download={siteConfig.resume.fileName}>
                <Download /> Résumé
              </a>
            </Button>
            <Button asChild variant="ghost" size="lg" className="px-4">
              <HashLink href="/#contact">Contact</HashLink>
            </Button>
            <span aria-hidden className="mx-1 hidden h-6 w-px bg-border-strong sm:block" />
            <div className="flex items-center gap-1">
              {siteConfig.socials
                .filter((s) => s.id !== "email")
                .map((s) => (
                  <Button key={s.id} asChild variant="ghost" size="icon">
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.label} profile`}
                    >
                      <SocialIcon id={s.id} />
                    </a>
                  </Button>
                ))}
            </div>
          </div>
        </div>

        <div
          className="enter relative mx-auto w-full max-w-[540px] lg:col-span-5 lg:max-w-none"
          style={d(400)}
        >
          <div aria-hidden className="absolute inset-[12%] -z-10 rounded-full bg-primary/10 blur-3xl" />
          <HeroVisual fallback={<StackIllustration />} />
          <p className="mt-2 text-center font-mono text-[0.68rem] text-subtle">
            fig.01 — the stack I work across · <span className="hidden md:inline">move your cursor</span>
            <span className="md:hidden">UI → API → data</span>
          </p>
        </div>
      </div>

      <div className="enter absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block" style={d(1400)}>
        <HashLink
          href="/#about"
          className="flex flex-col items-center gap-2 font-mono text-[0.65rem] tracking-[0.2em] text-subtle uppercase transition-colors hover:text-fg"
        >
          Scroll
          <ArrowDown className="size-3.5 animate-float" />
        </HashLink>
      </div>
    </section>
  );
}
