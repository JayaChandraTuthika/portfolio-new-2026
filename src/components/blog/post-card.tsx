import { ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn, formatDate } from "@/lib/utils";
import type { PostMeta } from "@/types";

export function PostCard({ post, className }: { post: PostMeta; className?: string }) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-2xl p-6 card-surface transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-border-strong",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="primary">{post.category}</Badge>
        {post.status === "draft" && <Badge tone="warning">Draft</Badge>}
      </div>
      <h3 className="mt-4 font-display text-lg leading-snug font-semibold tracking-tight">
        <Link
          prefetch
          href={`/blog/${post.slug}`}
          className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-ring"
        >
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{post.description}</p>
      <div className="mt-auto flex items-center justify-between pt-6 font-mono text-[0.7rem] text-subtle">
        <span className="flex items-center gap-3">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="flex items-center gap-1">
            <Clock className="size-3" aria-hidden /> {post.readingTime}
          </span>
        </span>
        <ArrowUpRight
          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
          aria-hidden
        />
      </div>
    </article>
  );
}
