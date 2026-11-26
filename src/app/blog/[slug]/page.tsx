import { runSync } from "@mdx-js/mdx";
import { ArrowLeft, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import * as runtime from "react/jsx-runtime";
import { mdxComponents } from "@/components/blog/mdx-components";
import { PostCard } from "@/components/blog/post-card";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { TableOfContents } from "@/components/blog/toc";
import { JsonLd } from "@/components/layout/json-ld";
import { PageSkeleton } from "@/components/layout/page-skeleton";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/config/site";
import { extractHeadings, getPost, getPosts, getRelatedPosts } from "@/lib/blog";
import { compilePost } from "@/lib/mdx";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  const posts = getPosts();
  // At least one param is required for a static build; unknown slugs 404 at runtime.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found" };
  const { meta } = post;
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/blog/${meta.slug}` },
    robots: meta.status === "draft" ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "article",
      title: meta.title,
      description: meta.description,
      publishedTime: meta.date,
      modifiedTime: meta.updated ?? meta.date,
      authors: [siteConfig.name],
      tags: meta.tags,
      url: `/blog/${meta.slug}`,
    },
  };
}

export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton variant="article" />}>
      <Article params={params} />
    </Suspense>
  );
}

async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const code = await compilePost(slug);
  if (!code) notFound();

  const { default: Content } = runSync(code, { ...runtime, baseUrl: import.meta.url });
  const { meta } = post;
  const headings = extractHeadings(post.content);
  const related = getRelatedPosts(meta);

  return (
    <ReadingProgress>
      <JsonLd
        data={[
          articleJsonLd(meta),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: meta.title, path: `/blog/${meta.slug}` },
          ]),
        ]}
      />
      <article className="container-page pt-32 pb-10 sm:pt-40">
        <header className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="enter inline-flex items-center gap-1.5 font-mono text-xs text-subtle transition-colors hover:text-fg"
            style={{ ["--d" as string]: 0 }}
          >
            <ArrowLeft className="size-3.5" aria-hidden /> All articles
          </Link>
          <div className="enter mt-8 flex flex-wrap items-center gap-2" style={{ ["--d" as string]: 80 }}>
            <Badge tone="primary">{meta.category}</Badge>
            {meta.status === "draft" && <Badge tone="warning">Draft — not yet reviewed</Badge>}
          </div>
          <h1
            className="enter mt-5 font-display text-4xl leading-[1.08] font-semibold tracking-[-0.035em] sm:text-5xl"
            style={{ ["--d" as string]: 140 }}
          >
            {meta.title}
          </h1>
          <p className="enter mt-5 text-lg leading-relaxed text-muted" style={{ ["--d" as string]: 200 }}>
            {meta.description}
          </p>
          <div
            className="enter mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-border py-4 font-mono text-xs text-subtle"
            style={{ ["--d" as string]: 260 }}
          >
            <span>{siteConfig.name}</span>
            <time dateTime={meta.date}>{formatDate(meta.date)}</time>
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden /> {meta.readingTime}
            </span>
          </div>
        </header>

        <div className="mx-auto mt-12 grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_220px]">
          <div className="prose-post mx-auto w-full max-w-3xl min-w-0">
            <Content components={mdxComponents} />
            {meta.tags.length > 0 && (
              <ul className="mt-12 flex flex-wrap gap-2 border-t border-border pt-6" aria-label="Tags">
                {meta.tags.map((t) => (
                  <li key={t} className="rounded-md bg-card-2 px-2 py-1 font-mono text-xs text-subtle">
                    #{t}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <TableOfContents headings={headings} />
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-label="Related articles" className="container-page pb-10">
          <div className="mx-auto max-w-6xl border-t border-border pt-12">
            <h2 className="font-display text-2xl font-semibold tracking-tight">Related articles</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {related.map((r) => (
                <PostCard key={r.slug} post={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </ReadingProgress>
  );
}
