"use client";

import { Plus } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface ExplorerSkill {
  name: string;
  icon: React.ReactNode;
  description: string;
  usedIn: string[];
}

export interface ExplorerCategory {
  id: string;
  title: string;
  blurb: string;
  items: ExplorerSkill[];
}

const layoutSpan: Record<string, string> = {
  frontend: "lg:col-span-2",
  backend: "lg:col-span-1",
  data: "lg:col-span-1",
  auth: "lg:col-span-1",
  languages: "lg:col-span-1",
  tools: "lg:col-span-3",
};

export function SkillsExplorer({
  categories,
  softSkills,
}: {
  categories: ExplorerCategory[];
  softSkills: readonly string[];
}) {
  const [filter, setFilter] = useState<string>("all");
  const [open, setOpen] = useState<string | null>(null);
  const filters = [{ id: "all", title: "All" }, ...categories.map((c) => ({ id: c.id, title: c.title }))];
  const visible = categories.filter((c) => filter === "all" || c.id === filter);
  const single = filter !== "all";

  return (
    <div>
      <div role="tablist" aria-label="Filter skills by category" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => {
                setFilter(f.id);
                setOpen(null);
              }}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm transition-colors",
                active ? "text-primary-fg" : "text-muted hover:text-fg",
              )}
            >
              {active && (
                <motion.span
                  layoutId="skill-filter"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{f.title}</span>
            </button>
          );
        })}
      </div>

      <LayoutGroup>
        <motion.div layout className="mt-8 grid gap-4 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((cat) => (
              <motion.section
                key={cat.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                aria-labelledby={`skills-${cat.id}`}
                className={cn(
                  "group/card relative overflow-hidden rounded-2xl p-5 card-surface sm:p-6",
                  single ? "lg:col-span-3" : layoutSpan[cat.id],
                )}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover/card:opacity-100"
                />
                <header className="flex items-start justify-between gap-4">
                  <div>
                    <h3 id={`skills-${cat.id}`} className="font-display text-xl font-semibold tracking-tight">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{cat.blurb}</p>
                  </div>
                  <span className="font-mono text-xs text-subtle">
                    {String(cat.items.length).padStart(2, "0")}
                  </span>
                </header>
                <ul
                  className={cn(
                    "mt-5 grid gap-1.5",
                    (cat.id === "frontend" || cat.id === "tools" || single) && "sm:grid-cols-2",
                    (single || cat.id === "tools") && "lg:grid-cols-3",
                    cat.id === "tools" && !single && "xl:grid-cols-4",
                  )}
                >
                  {cat.items.map((s) => {
                    const key = `${cat.id}:${s.name}`;
                    const isOpen = single || open === key;
                    return (
                      <motion.li key={s.name} layout="position">
                        <button
                          type="button"
                          onClick={() => !single && setOpen(isOpen ? null : key)}
                          aria-expanded={isOpen}
                          className={cn(
                            "group/skill w-full rounded-xl border px-3 py-2.5 text-left transition-all duration-300",
                            isOpen
                              ? "border-primary/30 bg-primary/[0.06]"
                              : "border-transparent hover:border-border hover:bg-card-2",
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-bg transition-transform duration-300 group-hover/skill:-translate-y-0.5 group-hover/skill:scale-105">
                              {s.icon}
                            </span>
                            <span className="flex-1 text-sm font-medium text-fg">{s.name}</span>
                            {!single && (
                              <Plus
                                aria-hidden
                                className={cn(
                                  "size-4 text-subtle transition-transform duration-300",
                                  isOpen && "rotate-45 text-accent-text",
                                )}
                              />
                            )}
                          </span>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.span
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                className="block overflow-hidden"
                              >
                                <span className="block pt-2 pl-12 text-[0.8rem] leading-relaxed text-muted">
                                  {s.description}
                                </span>
                                <span className="flex flex-wrap gap-1 pt-2 pl-12">
                                  {s.usedIn.map((u) => (
                                    <span
                                      key={u}
                                      className="rounded-md bg-card-2 px-1.5 py-0.5 font-mono text-[0.65rem] text-subtle"
                                    >
                                      {u}
                                    </span>
                                  ))}
                                </span>
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </button>
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.section>
            ))}
          </AnimatePresence>

          {filter === "all" && (
            <motion.section
              layout
              key="soft"
              aria-labelledby="skills-soft"
              className="flex flex-col gap-4 rounded-2xl p-5 card-surface sm:p-6 lg:col-span-3 lg:flex-row lg:items-center lg:justify-between"
            >
              <div>
                <h3 id="skills-soft" className="font-display text-xl font-semibold tracking-tight">
                  Ways of working
                </h3>
                <p className="mt-1 text-sm text-muted">The non-technical half of shipping good software.</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {softSkills.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-border bg-card-2 px-3 py-1.5 text-sm text-fg transition-colors hover:border-primary/40"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </motion.section>
          )}
        </motion.div>
      </LayoutGroup>
      <p className="mt-5 font-mono text-[0.7rem] text-subtle">
        No skill bars or percentages — click any item to see where I&apos;ve used it.
      </p>
    </div>
  );
}
