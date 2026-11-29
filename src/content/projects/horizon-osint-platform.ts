import type { Project } from "@/types";

// Source: résumé — "Horizon – OSINT & Cyber Threat Intelligence Platform", Dec 2024 – Present,
// professional project. REVIEW: describe your specific contribution in your own words and add
// approach / security / trade-off notes you can vouch for. Empty sections stay hidden.
export const horizonOsintPlatform: Project = {
  slug: "horizon-osint-platform",
  title: "Horizon",
  tagline: "OSINT & cyber threat intelligence platform.",
  category: "Cybersecurity Platform",
  kind: "Professional",
  organisation: "Infosec K2K",
  period: "Dec 2024 – Present",
  year: 2024,
  status: "Live",
  featured: true,
  illustration: "horizon",
  summary:
    "A real-time Open-Source Intelligence (OSINT) investigation platform that aggregates and analyzes data from multiple external sources to investigate domains, email addresses and phone numbers.",
  stack: ["Next.js", "Auth.js", "shadcn/ui", "Node.js", "Express.js", "PostgreSQL"],
  links: [{ label: "Visit Horizon", href: "https://horizon.infoseck2k.com/", kind: "live" }],
  overview:
    "Horizon is a real-time Open-Source Intelligence (OSINT) investigation platform. It aggregates and analyzes data from multiple external sources so investigators can look into digital entities such as domains, email addresses and phone numbers, and turn what they find into comprehensive intelligence reports.",
  features: [
    "Credential exposure detection",
    "Brand reputation analysis",
    "Domain spoofing detection",
    "Attack surface mapping",
    "Risk assessment",
    "Comprehensive intelligence report generation",
  ],
  problem:
    "Investigating a domain, email address or phone number means pulling signals from many separate external sources — and then making sense of them together.",
  contribution: [
    "Worked on the platform as a Full Stack Engineer at Infosec K2K — across the Next.js / shadcn/ui front end, the Node.js / Express APIs and the PostgreSQL data layer.",
  ],
  approach: [
    "Next.js with shadcn/ui components for the investigation interface; Auth.js for sign-in.",
    "Node.js / Express APIs aggregate external OSINT sources and run the analysis features.",
    "User access management is shared with other products through AUTH-MS.",
  ],
  outcome: ["Live at horizon.infoseck2k.com."],
  architecture: {
    caption: "Simplified, conceptual view based on the public feature set — not the production design.",
    nodes: [
      { id: "analyst", label: "Investigator", sub: "Domain · email · phone", col: 0, row: 1, tone: "edge" },
      { id: "web", label: "Next.js app", sub: "shadcn/ui · Auth.js", col: 1, row: 1, tone: "client" },
      { id: "api", label: "Express API", sub: "Node.js", col: 2, row: 1, tone: "server" },
      { id: "sources", label: "External sources", sub: "OSINT data", col: 3, row: 0, tone: "edge" },
      {
        id: "analysis",
        label: "Analysis",
        sub: "Detection & risk",
        col: 3,
        row: 1,
        tone: "server",
      },
      { id: "reports", label: "Reports", sub: "Intelligence output", col: 3, row: 2, tone: "server" },
      { id: "db", label: "PostgreSQL", sub: "Investigations", col: 4, row: 1, tone: "data" },
    ],
    edges: [
      ["analyst", "web"],
      ["web", "api", "REST"],
      ["api", "sources", "aggregate"],
      ["api", "analysis"],
      ["api", "reports"],
      ["analysis", "db"],
      ["reports", "db"],
    ],
  },
};
