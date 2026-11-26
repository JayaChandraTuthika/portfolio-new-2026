import type { SocialLink } from "@/types";

/**
 * Site-wide identity & contact settings.
 * Everything personal lives here or in `portfolio.ts` — UI components never hard-code it.
 */
export const siteConfig = {
  name: "Purna Sri Jayachandra",
  shortName: "Jayachandra",
  /** Used by the monogram + favicon. */
  initials: "JC",
  role: "Full-Stack Developer",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio.chandra.one").replace(/\/$/, ""),
  title: "Purna Sri Jayachandra — Full-Stack Developer (React · Next.js · Angular · Node.js)",
  description:
    "Portfolio of Purna Sri Jayachandra, a full-stack developer building modern, responsive and high-performance web applications with React, Next.js, Angular, Node.js, Express and MongoDB.",
  keywords: [
    "Full-Stack Developer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "MERN Stack Developer",
    "Angular Developer",
    "Node.js Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "Full-Stack Developer India",
    "Full-Stack Developer Andhra Pradesh",
    "Purna Sri Jayachandra",
  ],
  locale: "en_IN",

  email: "chandra4204@gmail.com",
  /** The phone number is intentionally not published. */

  location: {
    city: "Rajahmundry",
    region: "Andhra Pradesh",
    country: "India",
    display: "Rajahmundry, India",
    coordinates: "17.00° N · 81.80° E",
  },

  /** Drop a new PDF into /public/resume and update the path to replace it. */
  resume: {
    href: "/resume/Purna-Sri-Jayachandra-Resume.pdf",
    fileName: "Purna-Sri-Jayachandra-Resume.pdf",
  },

  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/JayaChandraTuthika",
      handle: "JayaChandraTuthika",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jayachandra-tuthika/",
      handle: "jayachandra-tuthika",
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:chandra4204@gmail.com",
      handle: "chandra4204@gmail.com",
    },
  ] satisfies SocialLink[],

  /**
   * Availability badge. Only switch `show` on when it is actually true.
   */
  availability: {
    show: false,
    label: "Open to new opportunities",
  },

  /** Optional portrait. Put a photo in /public/images and set the path (e.g. "/images/portrait.jpg"). */
  portrait: null as null | { src: string; alt: string },
} as const;

export type SiteConfig = typeof siteConfig;
