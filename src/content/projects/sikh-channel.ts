import type { Project } from "@/types";

// Source: résumé — "Sikh Channel – Digital Media & Community Platform", Dec 2024 – Sep 2025,
// professional project. REVIEW: add the organisation (e.g. "Infosec K2K") if it applies,
// and describe your specific contribution.
export const sikhChannel: Project = {
  slug: "sikh-channel",
  title: "Sikh Channel",
  tagline: "Digital media & community platform.",
  category: "Media Platform",
  kind: "Professional",
  period: "Dec 2024 – Sep 2025",
  year: 2024,
  status: "Live demo",
  featured: true,
  illustration: "media",
  summary:
    "A digital media platform promoting Sikh heritage, spirituality and community engagement worldwide — podcasts, TV shows, radio streaming, Gurbani, Kirtan and blog articles on one unified website.",
  stack: ["Next.js", "NextAuth.js", "Node.js", "PostgreSQL"],
  links: [{ label: "View site", href: "https://sikh-channel-demo.vercel.app/", kind: "live" }],
  overview:
    "Sikh Channel is a digital media platform that promotes Sikh heritage, spirituality and community engagement worldwide. It brings podcasts, TV shows, radio streaming, Gurbani, Kirtan and blog articles together on one unified, user-friendly website.",
  features: [
    "Podcasts",
    "TV shows",
    "Radio streaming",
    "Gurbani and Kirtan",
    "Blog articles",
    "User accounts with NextAuth.js",
  ],
  problem:
    "Bringing many kinds of media — audio, video, live radio and writing — into one experience that is easy to use.",
  contribution: ["Full stack development with Next.js, NextAuth.js, Node.js and PostgreSQL."],
  architecture: {
    caption: "Simplified, conceptual view based on the public feature set — not the production design.",
    nodes: [
      { id: "audience", label: "Audience", sub: "Worldwide visitors", col: 0, row: 1, tone: "edge" },
      { id: "web", label: "Next.js site", sub: "NextAuth.js", col: 1, row: 1, tone: "client" },
      { id: "api", label: "Node.js API", sub: "Content & accounts", col: 2, row: 1, tone: "server" },
      { id: "media", label: "Media", sub: "Podcasts · TV · radio", col: 3, row: 0, tone: "server" },
      { id: "content", label: "Content", sub: "Gurbani · Kirtan · blog", col: 3, row: 2, tone: "server" },
      { id: "db", label: "PostgreSQL", sub: "Catalogue & users", col: 4, row: 1, tone: "data" },
    ],
    edges: [
      ["audience", "web"],
      ["web", "api"],
      ["api", "media"],
      ["api", "content"],
      ["media", "db"],
      ["content", "db"],
    ],
  },
};
