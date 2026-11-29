import type { Project } from "@/types";

// Source: résumé — "Morecambe Football Club – Official Website & CMS Platform", Oct 2025 – Present,
// professional project. The illustration is generic on purpose — no club crest or branding.
// REVIEW: confirm the organisation and add your specific contribution.
export const morecambeFc: Project = {
  slug: "morecambe-fc",
  title: "Morecambe FC",
  tagline: "Official football club website & CMS platform.",
  category: "Website & CMS",
  kind: "Professional",
  organisation: "Infosec K2K",
  period: "Oct 2025 – Present",
  year: 2025,
  status: "Live",
  featured: true,
  illustration: "football",
  summary:
    "A comprehensive football club website with an integrated content management system — club news, player and staff profiles, fixtures, results, league standings, live audio commentary, ticket booking and merchandise.",
  stack: ["React.js", "Vite", "Next.js", "Node.js", "Express.js", "PostgreSQL"],
  links: [{ label: "Visit morecambefc.com", href: "https://www.morecambefc.com/", kind: "live" }],
  overview:
    "The official website for Morecambe Football Club, with an integrated content management system. Fans get club news, player and staff profiles, match fixtures, results, league standings, live audio commentary, ticket booking and merchandise shopping; administrators use the CMS to manage and publish club content efficiently.",
  features: [
    "Club news",
    "Player and staff profiles",
    "Match fixtures, results and league standings",
    "Live audio commentary",
    "Ticket booking",
    "Merchandise shopping",
    "CMS for managing and publishing club content",
  ],
  problem:
    "A club website has to serve fans on match day and every day in between — while the club's own staff need to keep news, squads and fixtures up to date without developer help.",
  contribution: [
    "Full stack development on the platform — React.js, Vite and Next.js on the front end with Node.js, Express.js and PostgreSQL behind it.",
  ],
  approach: [
    "The public club website and the integrated CMS are built on a Node.js / Express.js and PostgreSQL back end.",
    "Access to the administrative platform is managed through AUTH-MS.",
  ],
  outcome: ["Live at morecambefc.com."],
  architecture: {
    caption: "Simplified, conceptual view based on the public feature set — not the production design.",
    nodes: [
      { id: "fans", label: "Fans", sub: "Web visitors", col: 0, row: 0, tone: "edge" },
      { id: "admins", label: "Club admins", sub: "Content editors", col: 0, row: 2, tone: "edge" },
      { id: "site", label: "Club website", sub: "News · fixtures · shop", col: 1, row: 0, tone: "client" },
      { id: "cms", label: "CMS", sub: "Manage & publish", col: 1, row: 2, tone: "client" },
      { id: "api", label: "Express API", sub: "Node.js", col: 2, row: 1, tone: "server" },
      { id: "auth", label: "AUTH-MS", sub: "Admin access", col: 3, row: 2, tone: "server" },
      { id: "db", label: "PostgreSQL", sub: "Club content", col: 3, row: 0, tone: "data" },
    ],
    edges: [
      ["fans", "site"],
      ["admins", "cms"],
      ["site", "api", "REST"],
      ["cms", "api"],
      ["api", "db"],
      ["api", "auth"],
    ],
  },
};
