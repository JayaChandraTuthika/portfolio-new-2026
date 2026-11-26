import type { Metadata } from "next";
import { BlogExplorer } from "@/components/blog/blog-explorer";
import { PostCard } from "@/components/blog/post-card";
import { PageHero } from "@/components/layout/page-hero";
import { Badge } from "@/components/ui/badge";
import { getPosts, getUpcomingPosts, showDrafts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on React, Next.js, Node.js, REST APIs and front-end performance.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getPosts();
  const featured = posts.find((p) => p.featured);
  const cards = Object.fromEntries(posts.map((p) => [p.slug, <PostCard key={p.slug} post={p} />]));
  const upcoming = posts.length === 0 ? getUpcomingPosts() : [];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        eyebrow="<Writing />"
        title="Notes on building for the web"
        description="Practical write-ups on React, Next.js, Node.js APIs and performance — the things I work with every day."
      >
        {showDrafts && posts.some((p) => p.status === "draft") && (
          <p
            className="enter mt-6 inline-flex items-center gap-2 rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-xs text-fg"
            style={{ ["--d" as string]: 300 }}
          >
            <Badge tone="warning">Preview</Badge> Draft articles are visible because this is a development or
            preview build.
          </p>
        )}
      </PageHero>

      <div className="container-page pb-16">
        {featured && (
          <section aria-label="Featured article" className="mb-14">
            <p className="mb-4 font-mono text-[0.68rem] tracking-[0.14em] text-subtle uppercase">Featured</p>
            <div className="border-beam rounded-2xl">
              <PostCard post={featured} className="p-8 sm:p-10 [&_h3]:text-2xl sm:[&_h3]:text-3xl" />
            </div>
          </section>
        )}

        {posts.length > 0 ? (
          <BlogExplorer posts={posts} cards={cards} />
        ) : (
          <section
            aria-label="Upcoming articles"
            className="rounded-3xl border border-dashed border-border-strong p-8 sm:p-12"
          >
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              First articles are in review
            </h2>
            <p className="mt-2 max-w-xl text-muted">
              Only reviewed and approved articles are published here. These are coming soon:
            </p>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {upcoming.map((p) => (
                <li key={p.slug} className="rounded-2xl p-5 card-surface">
                  <p className="font-mono text-[0.68rem] tracking-[0.14em] text-subtle uppercase">
                    {p.category}
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold">{p.title}</p>
                  <p className="mt-1 text-sm text-muted">{p.description}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
