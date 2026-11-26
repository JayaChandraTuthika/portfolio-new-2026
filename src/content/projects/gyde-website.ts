import type { Project } from "@/types";

// Source: résumé — "Gyde website", May 2023 – Current, professional project.
// REVIEW: add details you can vouch for. Empty sections stay hidden.
export const gydeWebsite: Project = {
  slug: "gyde-website",
  title: "Gyde Website",
  tagline: "The web home of a digital adoption platform.",
  category: "Web Platform",
  kind: "Professional",
  organisation: "DAI Labs (Gyde)",
  period: "May 2023 – Present",
  year: 2023,
  status: "Live",
  featured: true,
  illustration: "gyde",
  summary:
    "The website for Gyde, a digital adoption platform that helps businesses improve their website's user experience through digital adoption solutions.",
  stack: ["EJS", "Node.js", "Express", "MongoDB", "npm"],
  links: [{ label: "Visit gyde.ai", href: "https://gyde.ai/", kind: "live" }],
  overview:
    "Gyde is a digital adoption platform that helps businesses improve their website's user experience. The Gyde website presents the product and is built with server-rendered EJS templates on Node.js and Express, with MongoDB in the stack.",
  problem:
    "A product that sells better user experience needs a website that is itself fast, clear and polished.",
  contribution: [
    "Built responsive pages with EJS templates served by Node.js and Express.",
    "Worked on performance and the overall user experience.",
  ],
  approach: [
    "Server-rendered EJS keeps pages lightweight and quick to first paint.",
    "Express handles routing, with MongoDB available for data-backed content.",
  ],
  outcome: ["Live at gyde.ai."],
  architecture: {
    caption: "Simplified, conceptual request flow — not the production design.",
    nodes: [
      { id: "browser", label: "Visitor", sub: "Browser", col: 0, row: 1, tone: "edge" },
      { id: "express", label: "Express server", sub: "Node.js routes", col: 1, row: 1, tone: "server" },
      { id: "ejs", label: "EJS templates", sub: "Server-rendered HTML", col: 2, row: 0, tone: "client" },
      { id: "assets", label: "Static assets", sub: "CSS · JS · images", col: 2, row: 2, tone: "client" },
      { id: "db", label: "MongoDB", sub: "Data", col: 3, row: 1, tone: "data" },
    ],
    edges: [
      ["browser", "express", "HTTP"],
      ["express", "ejs", "render"],
      ["express", "assets"],
      ["express", "db"],
    ],
  },
};
