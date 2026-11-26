import { Reveal } from "@/components/animations/reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { cn } from "@/lib/utils";

/**
 * Section eyebrow rendered as a JSX tag — `[01] ── <About />` — the site's signature motif.
 */
export function SectionHeading({
  index,
  tag,
  title,
  description,
  className,
  align = "left",
  as = "h2",
}: {
  index: string;
  tag: string;
  title: string;
  description?: React.ReactNode;
  className?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal blur={false} y={10}>
        <p
          className={cn(
            "flex items-center gap-3 font-mono text-xs tracking-tight text-subtle",
            align === "center" && "justify-center",
          )}
        >
          <span>[{index}]</span>
          <span aria-hidden className="h-px w-8 bg-border-strong" />
          <span>
            <span className="text-accent-text">&lt;</span>
            <span className="text-fg">{tag}</span>
            <span className="text-accent-text"> /&gt;</span>
          </span>
        </p>
      </Reveal>
      <TextReveal
        as={as}
        text={title}
        className="mt-5 font-display text-[2.15rem] leading-[1.06] font-semibold tracking-[-0.035em] sm:text-5xl lg:text-[3.4rem]"
      />
      {description && (
        <Reveal delay={0.12}>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
