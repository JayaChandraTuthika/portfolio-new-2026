"use client";

import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import type { PostMeta } from "@/types";

/** Client-side search + category/tag filtering. Cards are server-rendered and passed in. */
export function BlogExplorer({
  posts,
  cards,
}: {
  posts: PostMeta[];
  cards: Record<string, React.ReactNode>;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [tag, setTag] = useState<string | null>(null);

  const categories = useMemo(() => ["All", ...Array.from(new Set(posts.map((p) => p.category)))], [posts]);
  const tags = useMemo(() => Array.from(new Set(posts.flatMap((p) => p.tags))).sort(), [posts]);

  const results = posts.filter((p) => {
    const q = query.trim().toLowerCase();
    const matchesQ = !q || `${p.title} ${p.description} ${p.tags.join(" ")}`.toLowerCase().includes(q);
    return matchesQ && (category === "All" || p.category === category) && (!tag || p.tags.includes(tag));
  });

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
            placeholder="Search articles…"
            aria-label="Search articles"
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
      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by tag">
          <span className="mr-1 font-mono text-[0.68rem] tracking-[0.14em] text-subtle uppercase">Tags</span>
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tag === t}
              onClick={() => setTag(tag === t ? null : t)}
              className={cn(
                "rounded-md px-2 py-0.5 font-mono text-[0.7rem] transition-colors",
                tag === t ? "bg-secondary/15 text-secondary-text" : "bg-card-2 text-subtle hover:text-fg",
              )}
            >
              #{t}
            </button>
          ))}
          {tag && (
            <button
              type="button"
              onClick={() => setTag(null)}
              className="ml-1 inline-flex items-center gap-1 text-xs text-muted hover:text-fg"
            >
              <X className="size-3" aria-hidden /> clear
            </button>
          )}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {results.length} article{results.length === 1 ? "" : "s"} found
      </p>

      <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {results.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              {cards[p.slug]}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {results.length === 0 && (
        <p className="mt-10 text-center text-muted">No articles match your filters.</p>
      )}
    </div>
  );
}
