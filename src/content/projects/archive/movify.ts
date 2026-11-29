import type { Project } from "@/types";

// Source: résumé — "Movify", Dec 2022 – Apr 2023, personal project.
// REVIEW: add the GitHub repo link and any details you can vouch for.
export const movify: Project = {
  slug: "movify",
  title: "Movify",
  tagline: "Explore the latest movies online.",
  category: "Full-Stack (MERN)",
  kind: "Personal",
  period: "Dec 2022 – Apr 2023",
  year: 2023,
  status: "Live demo",
  featured: true,
  illustration: "movify",
  summary:
    "A full-stack MERN project — a user-friendly platform for exploring popular movies and TV shows, built with React, Node.js, Express and MongoDB.",
  stack: ["React", "Node.js", "Express", "MongoDB", "npm"],
  links: [{ label: "Live demo", href: "https://jayachandra-movify-proj.netlify.app/", kind: "live" }],
  overview:
    "Movify is a personal full-stack project: a user-friendly platform for exploring popular movies and TV shows. It is built on the MERN stack — a React front end talking to a Node.js / Express API with MongoDB.",
  problem: "Make it easy and pleasant to browse popular movies and TV shows in one place.",
  contribution: ["Built end to end as a personal project — React UI, Express API and MongoDB data layer."],
  outcome: ["Deployed and publicly accessible as a live demo."],
  architecture: {
    caption: "Simplified, conceptual MERN architecture.",
    nodes: [
      { id: "user", label: "User", sub: "Browser", col: 0, row: 1, tone: "edge" },
      { id: "react", label: "React SPA", sub: "Components · routing", col: 1, row: 1, tone: "client" },
      { id: "api", label: "Express API", sub: "Node.js", col: 2, row: 1, tone: "server" },
      { id: "db", label: "MongoDB", sub: "Documents", col: 3, row: 1, tone: "data" },
    ],
    edges: [
      ["user", "react"],
      ["react", "api", "REST"],
      ["api", "db"],
    ],
  },
};
