"use client";

import { Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface ExplorerProject {
  slug: string;
  title: string;
  category: string;
  kind: string;
  text: string;
  node: React.ReactNode;
}

export function ProjectExplorer({ projects }: { projects: ExplorerProject[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const q = query.trim().toLowerCase();
  const results = projects.filter(
    (p) => (category === "All" || p.category === category) && (!q || p.text.toLowerCase().includes(q)),
  );

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-subtle"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or technology…"
            aria-label="Search projects"
            className="h-11 w-full rounded-xl border border-border-strong bg-card pr-4 pl-10 text-sm transition outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                category === c
                  ? "border-primary bg-primary text-primary-fg"
                  : "border-border text-muted hover:text-fg",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {results.length} project{results.length === 1 ? "" : "s"} shown
      </p>
      <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {results.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {p.node}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {results.length === 0 && (
        <p className="mt-12 text-center text-muted">No projects match — try another technology.</p>
      )}
    </div>
  );
}
