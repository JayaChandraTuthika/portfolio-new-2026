import { TechIcon } from "@/components/ui/tech-icon";
import { marqueeTech } from "@/config/portfolio";
import { techIcons } from "@/lib/icons";

export function TechMarquee() {
  const items = [...marqueeTech, ...marqueeTech];
  return (
    <section
      aria-label="Technologies I work with"
      className="relative border-y border-border bg-bg-elevated/50"
    >
      <div className="container-page flex items-center gap-6 py-5 sm:gap-10">
        <p className="hidden shrink-0 font-mono text-xs text-subtle md:block">
          <span className="text-accent-text">{"//"}</span> daily drivers
        </p>
        <div className="group relative flex-1 overflow-hidden mask-fade-x">
          <ul className="flex w-max animate-marquee items-center [--marquee-duration:55s] group-hover:[animation-play-state:paused]">
            {items.map((key, i) => (
              <li
                key={`${key}-${i}`}
                aria-hidden={i >= marqueeTech.length ? true : undefined}
                className="group/item flex items-center gap-2.5 pr-10 text-muted transition-colors hover:text-fg"
              >
                <TechIcon
                  sprite
                  name={key}
                  className="size-5 opacity-80 grayscale transition-all group-hover/item:opacity-100 group-hover/item:grayscale-0"
                />
                <span className="text-sm font-medium whitespace-nowrap">{techIcons[key].title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
