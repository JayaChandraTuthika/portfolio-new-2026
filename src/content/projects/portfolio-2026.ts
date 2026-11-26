import type { Project } from "@/types";

// This website. Everything below describes how the site is actually built.
export const portfolio2026: Project = {
  slug: "portfolio-2026",
  title: "Portfolio 2026",
  tagline: "This site — a portfolio that demonstrates the craft, not just lists it.",
  category: "Frontend Engineering",
  kind: "Personal",
  period: "2026",
  year: 2026,
  status: "You're looking at it",
  featured: true,
  illustration: "portfolio",
  summary:
    "A Next.js 16 portfolio with a WebGL hero, an interactive architecture playground, an MDX blog and a secure contact pipeline — built on Server Components with small client islands.",
  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "Motion",
    "GSAP",
    "Three.js / R3F",
    "React Flow",
    "Recharts",
    "MDX",
    "Zod",
    "Resend",
    "Playwright",
  ],
  links: [],
  overview:
    "A résumé lists technologies; a portfolio can demonstrate them. This site is designed as a working sample: every section is a real component, the 3D hero and the architecture playground are interactive, and all personal content lives in typed config files rather than in the UI.",
  problem:
    "Show front-end craft and full-stack understanding in a way recruiters and engineers can explore in under a minute — without sacrificing speed or accessibility.",
  challenge:
    "Combining WebGL, scroll animation and rich interactivity with fast loading, no layout shift, good accessibility and a strict Content Security Policy.",
  contribution: [
    "Information architecture, visual design system and both colour themes.",
    "Server-first implementation with interactive client islands.",
    "Content model that keeps every personal fact in /src/config and /src/content.",
  ],
  approach: [
    "Server Components by default; only interactive pieces (3D, playground, forms, palette) ship JavaScript.",
    "The 3D scene loads after first paint, pauses off-screen and falls back to an SVG on low-power devices or with reduced motion.",
    "Hero entrance is pure CSS so the headline paints before hydration.",
    "Cache Components: every page is prerendered to static HTML; the only request-time work is the contact API (and a tiny status check it exposes).",
  ],
  security: [
    "Strict security headers: CSP, frame-ancestors none, HSTS, nosniff, referrer and permissions policies.",
    "Contact API validates on the server with Zod, checks origin, uses a honeypot and timing check, and rate-limits by IP.",
    "The Resend API key is server-only; the browser never sees it.",
    "No third-party scripts, trackers or analytics.",
  ],
  tradeoffs: [
    "CSP uses 'unsafe-inline' for scripts instead of nonces so pages can stay statically prerendered and CDN-cacheable.",
    "The rate limiter is in-memory (per server instance) — simple and dependency-free, but not shared across instances.",
  ],
  future: [
    "Publish the reviewed blog articles.",
    "Add screenshots and deeper write-ups to the professional case studies.",
  ],
  architecture: {
    caption: "How this site is put together.",
    nodes: [
      { id: "visitor", label: "Visitor", sub: "Browser", col: 0, row: 1, tone: "edge" },
      { id: "shell", label: "Static shell", sub: "Prerendered RSC", col: 1, row: 0, tone: "client" },
      { id: "islands", label: "Client islands", sub: "3D · Flow · Forms", col: 1, row: 2, tone: "client" },
      { id: "content", label: "Typed content", sub: "config/*.ts · MDX", col: 2, row: 0, tone: "data" },
      { id: "api", label: "/api/contact", sub: "Zod · rate limit", col: 2, row: 2, tone: "server" },
      { id: "resend", label: "Resend", sub: "Email delivery", col: 3, row: 2, tone: "edge" },
    ],
    edges: [
      ["visitor", "shell", "HTML"],
      ["visitor", "islands", "hydrate"],
      ["shell", "content", "build"],
      ["islands", "api", "POST"],
      ["api", "resend"],
    ],
  },
};
