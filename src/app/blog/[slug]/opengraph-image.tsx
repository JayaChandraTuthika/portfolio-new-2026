import { getPost, getPosts } from "@/lib/blog";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Article";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  const posts = getPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "__none__" }];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return renderOg({
    eyebrow: post ? `Blog · ${post.meta.category}` : "Blog",
    title: post?.meta.title ?? "Article",
    subtitle: post ? post.meta.readingTime : undefined,
  });
}
