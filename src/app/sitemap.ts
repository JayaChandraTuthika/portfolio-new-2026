import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/content/projects";
import { getPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticRoutes = ["", "/about", "/experience", "/projects", "/architecture", "/blog", "/contact"].map(
    (path) => ({
      url: `${base}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    }),
  );
  const projectRoutes = projects.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  const postRoutes = getPosts()
    .filter((p) => p.status === "published")
    .map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.updated ?? p.date, priority: 0.6 }));
  return [...staticRoutes, ...projectRoutes, ...postRoutes];
}
