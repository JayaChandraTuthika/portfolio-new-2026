import type { Project } from "@/types";

// Source: résumé — "Kidolearning & Kidoschool", Sep 2023 – Dec 2024, professional project.
// REVIEW: expand the empty sections (approach, security, trade-offs, lessons, outcome)
// with details you can personally vouch for. Empty sections stay hidden on the site.
export const kidoLearningPlatform: Project = {
  slug: "kido-learning-platform",
  title: "Kidolearning & Kidoschool",
  tagline: "A multi-user learning platform for institutions.",
  category: "EdTech Platform",
  kind: "Professional",
  organisation: "DAI Labs (Gyde)",
  period: "Sep 2023 – Dec 2024",
  year: 2023,
  status: "Live product",
  featured: true,
  illustration: "kido",
  summary:
    "A multi-user learning management system that lets institutions create, organize, visualize and manage learning across every user level — with built-in analytics, report card generation and certificate issuance.",
  stack: ["Angular", "EJS", "Node.js", "Express", "MongoDB", "npm"],
  links: [{ label: "Visit platform", href: "https://mykidolearning.gyde.ai/#/login", kind: "live" }],
  overview:
    "Kidolearning & Kidoschool is a multi-user learning management system built for institutions. It lets them create, organize, visualize and manage learning across every user level, with built-in analytics, report card generation and certificate issuance.",
  features: [
    "Multi-user, multi-level access",
    "Learning analytics",
    "Report card generation",
    "Certificate issuance",
  ],
  problem:
    "Institutions need a single place where different kinds of users can organise learning, follow progress and produce documents such as report cards and certificates.",
  challenge:
    "Supporting several user levels from one product — each with its own view of the institution — while keeping data-heavy screens such as analytics and report cards clear and responsive.",
  contribution: [
    "Contributed to building the platform at DAI Labs (Gyde) using Angular, Node.js and MongoDB.",
    "Built full stack features with Node.js, Express.js and REST APIs for seamless data flow between front end and back end.",
    "Worked on performance optimization and UX improvements.",
  ],
  approach: [
    "Angular powers the interactive application, while EJS templates render server-side views from Express.",
    "Feature areas — learning content, analytics, report cards and certificates — sit on a shared REST API and MongoDB data layer.",
  ],
  outcome: ["Live and available to institutions at mykidolearning.gyde.ai."],
  architecture: {
    caption: "Simplified, conceptual view based on the public feature set — not the production design.",
    nodes: [
      { id: "users", label: "Institution users", sub: "Multiple user levels", col: 0, row: 1, tone: "edge" },
      { id: "spa", label: "Angular app", sub: "Interactive UI", col: 1, row: 0, tone: "client" },
      { id: "ejs", label: "EJS views", sub: "Server-rendered", col: 1, row: 2, tone: "client" },
      { id: "api", label: "Express REST API", sub: "Node.js", col: 2, row: 1, tone: "server" },
      { id: "analytics", label: "Analytics", col: 3, row: 0, tone: "server" },
      { id: "reports", label: "Report cards", col: 3, row: 1, tone: "server" },
      { id: "certs", label: "Certificates", col: 3, row: 2, tone: "server" },
      { id: "db", label: "MongoDB", sub: "Documents", col: 4, row: 1, tone: "data" },
    ],
    edges: [
      ["users", "spa"],
      ["users", "ejs"],
      ["spa", "api", "REST"],
      ["ejs", "api"],
      ["api", "analytics"],
      ["api", "reports"],
      ["api", "certs"],
      ["analytics", "db"],
      ["reports", "db"],
      ["certs", "db"],
    ],
  },
};
