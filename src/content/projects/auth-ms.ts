import type { Project } from "@/types";

// Source: résumé — "AUTH-MS – Centralized Authentication & Authorization Microservice",
// Jan 2025 – Present, professional project. REVIEW: add details you can vouch for.
export const authMs: Project = {
  slug: "auth-ms",
  title: "AUTH-MS",
  tagline: "Centralized authentication & authorization microservice.",
  category: "Backend Microservice",
  kind: "Professional",
  organisation: "Infosec K2K",
  period: "Jan 2025 – Present",
  year: 2025,
  status: "In production use",
  featured: true,
  illustration: "authms",
  summary:
    "A reusable backend microservice that centralizes authentication, authorization and user access management across multiple applications.",
  stack: ["Node.js", "Express.js", "PostgreSQL", "Prisma ORM"],
  links: [],
  overview:
    "AUTH-MS is a reusable backend microservice that centralizes authentication, authorization and user access management for multiple applications. It provides a unified authentication layer and configurable access control, and it is integrated into Horizon and the Morecambe FC administrative platform.",
  features: [
    "Unified authentication layer shared by multiple applications",
    "Configurable access control",
    "Centralized user access management",
    "Integrated with Horizon and the Morecambe FC admin platform",
  ],
  problem:
    "When every application implements its own sign-in and permissions, access rules drift apart and every product repeats the same work.",
  contribution: ["Backend development of the service with Node.js, Express.js, PostgreSQL and Prisma ORM."],
  architecture: {
    caption: "Simplified, conceptual view — not the production design.",
    nodes: [
      { id: "horizon", label: "Horizon", sub: "Client application", col: 0, row: 0, tone: "client" },
      { id: "mfc", label: "Morecambe FC admin", sub: "Client application", col: 0, row: 2, tone: "client" },
      { id: "auth", label: "AUTH-MS", sub: "Node.js · Express", col: 1, row: 1, tone: "server" },
      { id: "authn", label: "Authentication", sub: "Unified sign-in", col: 2, row: 0, tone: "server" },
      { id: "access", label: "Access control", sub: "Configurable rules", col: 2, row: 2, tone: "server" },
      { id: "prisma", label: "Prisma ORM", sub: "Data access", col: 3, row: 1, tone: "server" },
      { id: "db", label: "PostgreSQL", sub: "Users & permissions", col: 4, row: 1, tone: "data" },
    ],
    edges: [
      ["horizon", "auth"],
      ["mfc", "auth"],
      ["auth", "authn"],
      ["auth", "access"],
      ["authn", "prisma"],
      ["access", "prisma"],
      ["prisma", "db"],
    ],
  },
};
