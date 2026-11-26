import { Counter } from "@/components/animations/counter";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";
import { metrics } from "@/config/portfolio";
import { getYearsOfExperience } from "@/lib/experience";

/** Verified, résumé-backed counts only. Metrics with a null value are hidden. */
export async function Impact() {
  const years = await getYearsOfExperience();
  const items = metrics
    .map((m) => ({ ...m, resolved: m.value === "auto-years" ? years : m.value }))
    .filter((m): m is typeof m & { resolved: number } => typeof m.resolved === "number" && m.resolved > 0);
  if (!items.length) return null;

  return (
    <section aria-label="By the numbers" className="relative">
      <div className="container-page">
        <RevealGroup className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border lg:grid-cols-4">
          {items.map((m) => (
            <RevealItem
              key={m.id}
              className="group relative bg-bg-elevated p-6 transition-colors hover:bg-card sm:p-8"
            >
              <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-fg sm:text-6xl">
                <Counter value={m.resolved} suffix={m.suffix} />
              </p>
              <p className="mt-3 text-sm font-medium text-fg">{m.label}</p>
              <p className="mt-1 font-mono text-[0.68rem] text-subtle">{m.note}</p>
              <span
                aria-hidden
                className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-primary to-secondary transition-transform duration-500 group-hover:scale-x-100 sm:inset-x-8"
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
