import { iconColor, techIcons, type TechIconKey } from "@/lib/icons";
import { cn } from "@/lib/utils";

/**
 * Technology logo. `sprite` mode references a <symbol> from <TechIconSprite /> so
 * repeated logos (marquee, skills) don't repeat their path data in the HTML.
 */
export function TechIcon({
  name,
  className,
  colored = true,
  title,
  sprite = false,
}: {
  name: TechIconKey;
  className?: string;
  colored?: boolean;
  title?: string;
  sprite?: boolean;
}) {
  const icon = techIcons[name];
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("size-5 shrink-0", className)}
      fill={colored ? iconColor(icon.hex) : "currentColor"}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {sprite ? <use href={`#ti-${name}`} /> : <path d={icon.path} />}
    </svg>
  );
}

/** Renders each logo's path once as a <symbol>. Place once per page that uses `sprite` icons. */
export function TechIconSprite({ names }: { names: readonly TechIconKey[] }) {
  const unique = Array.from(new Set(names));
  return (
    <svg aria-hidden className="absolute size-0 overflow-hidden" focusable="false">
      {unique.map((n) => (
        <symbol key={n} id={`ti-${n}`} viewBox="0 0 24 24">
          <path d={techIcons[n].path} />
        </symbol>
      ))}
    </svg>
  );
}
