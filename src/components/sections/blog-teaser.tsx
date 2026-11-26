import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { PostCard } from "@/components/blog/post-card";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { getPosts, getUpcomingPosts } from "@/lib/blog";

export function BlogTeaser() {
  const posts = getPosts();
  const featured = [...posts.filter((p) => p.featured), ...posts.filter((p) => !p.featured)].slice(0, 3);
  const upcoming = posts.length === 0 ? getUpcomingPosts().slice(0, 3) : [];

  return (
    <section id="blog" aria-label="Writing" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="07"
            tag="Writing"
            title="Notes from the front end (and the back)."
            description="Practical write-ups on React, Next.js, APIs and performance."
          />
          <Reveal>
            <Button asChild variant="outline">
              <Link href="/blog">
                All articles <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <PostCard post={p} />
            </Reveal>
          ))}
          {upcoming.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <div className="h-full rounded-2xl border-dashed p-6 card-surface">
                <p className="font-mono text-[0.68rem] tracking-[0.14em] text-subtle uppercase">
                  In review · {p.category}
                </p>
                <p className="mt-3 font-display text-lg leading-snug font-semibold tracking-tight text-fg/80">
                  {p.title}
                </p>
                <p className="mt-2 text-sm text-muted">{p.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
