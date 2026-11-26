import "server-only";
import { compile } from "@mdx-js/mdx";
import rehypeShiki from "@shikijs/rehype";
import { cacheLife } from "next/cache";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { getPost } from "./blog";

/**
 * Compiles a post's MDX to a function body once per build (cached),
 * with dual-theme Shiki highlighting so code blocks follow the site theme.
 */
export async function compilePost(slug: string): Promise<string | null> {
  "use cache";
  cacheLife("max");
  const post = getPost(slug);
  if (!post) return null;
  const file = await compile(post.content, {
    outputFormat: "function-body",
    development: false,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypeShiki,
        {
          themes: { light: "github-light", dark: "github-dark-dimmed" },
          addLanguageClass: true,
        },
      ],
    ],
  });
  return String(file);
}
