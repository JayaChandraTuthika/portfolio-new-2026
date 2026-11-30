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
  role: "Full Stack Developer",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.jayachandra.site").replace(/\/$/, ""),
  title: "Purna Sri Jayachandra — Full Stack Developer (React · Next.js · Node.js · PostgreSQL)",
  description:
    "Portfolio of Purna Sri Jayachandra, a full stack developer with 3+ years of experience building modern, responsive and high-performance web applications with React, Next.js, Angular, Node.js, Express, PostgreSQL and MongoDB.",
  keywords: [
    "Full Stack Developer",
    "Front-End Developer",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Angular Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "PostgreSQL",
    "Full Stack Developer India",
    "Full Stack Developer Andhra Pradesh",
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
  },

  /**
   * EmailJS settings for the contact form. Like the previous portfolio, the form sends
   * straight from the visitor's browser with `@emailjs/browser`, so it works on any host
   * without extra setup. These three values are public by design (EmailJS calls it the
   * *public* key). Never put the EmailJS private key here.
   * Set NEXT_PUBLIC_EMAILJS_* environment variables to override them per deployment.
   */
  emailjs: {
    serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_ehyhkof",
    templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_epzv3hp",
    publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "aVKSRrNO9vwA3dbIm",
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
