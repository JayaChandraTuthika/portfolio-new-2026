import "server-only";
import fs from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { Heading, PostMeta } from "@/types";

const BLOG_DIR = path.join(process.cwd(), "src", "content", "blog");

/**
 * Drafts are visible in `next dev`, or in any build when SHOW_DRAFTS=true.
 * Production builds publish only posts with `status: published`.
 */
export const showDrafts = process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "true";

interface RawPost {
  meta: PostMeta;
  content: string;
}

function readPost(file: string): RawPost {
  const source = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
  const { data, content } = matter(source);
  const stats = readingTime(content);
  const slug = file.replace(/\.mdx?$/, "");
  return {
    content,
    meta: {
      slug,
      title: String(data.title),
      description: String(data.description ?? ""),
      date: String(data.date),
      updated: data.updated ? String(data.updated) : undefined,
      category: String(data.category ?? "General"),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      featured: Boolean(data.featured),
      status: data.status === "published" ? "published" : "draft",
      readingTime: stats.text,
      words: stats.words,
    },
  };
}

function allRaw(): RawPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(readPost)
    .sort((a, b) => (a.meta.date < b.meta.date ? 1 : -1));
}

/** Posts that may be shown on the site right now. */
export function getPosts(): PostMeta[] {
  return allRaw()
    .map((p) => p.meta)
    .filter((m) => showDrafts || m.status === "published");
}

/** Draft titles — shown as "in review" placeholders when nothing is published yet. */
export function getUpcomingPosts(): PostMeta[] {
  return allRaw()
    .map((p) => p.meta)
    .filter((m) => m.status === "draft");
}

export function getPost(slug: string): RawPost | undefined {
  if (!/^[a-z0-9-]+$/.test(slug)) return undefined;
  const file = ["mdx", "md"]
    .map((ext) => `${slug}.${ext}`)
    .find((f) => fs.existsSync(path.join(BLOG_DIR, f)));
  if (!file) return undefined;
  const post = readPost(file);
  if (!showDrafts && post.meta.status !== "published") return undefined;
  return post;
}

/** h2/h3 headings for the table of contents — slugged exactly like rehype-slug. */
export function extractHeadings(content: string): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  let inFence = false;
  for (const line of content.split("\n")) {
    if (line.trim().startsWith("```")) inFence = !inFence;
    if (inFence) continue;
    const m = /^(#{2,3})\s+(.+?)\s*#*$/.exec(line);
    if (m) {
      const text = m[2].replace(/`/g, "").replace(/\*\*/g, "").trim();
      headings.push({ depth: m[1].length as 2 | 3, text, id: slugger.slug(text) });
    }
  }
  return headings;
}

export function getRelatedPosts(meta: PostMeta, limit = 2): PostMeta[] {
  return getPosts()
    .filter((p) => p.slug !== meta.slug)
    .map((p) => ({
      p,
      score: (p.category === meta.category ? 2 : 0) + p.tags.filter((t) => meta.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}
