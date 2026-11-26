import type { TechIconKey } from "@/lib/icons";

export type SocialId = "github" | "linkedin" | "email";

export interface SocialLink {
  id: SocialId;
  label: string;
  href: string;
  handle: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  /** Short monogram used instead of a logo (no logos are used without permission). */
  monogram: string;
  role: string;
  location: string;
  /** ISO year-month, e.g. "2024-12" */
  start: string;
  /** ISO year-month or null for "Present" */
  end: string | null;
  kind: "work" | "training";
  summary: string;
  responsibilities: string[];
  /** Qualitative achievements taken from the résumé. No invented numbers. */
  achievements: string[];
  stack: string[];
  projects?: string[];
}

export interface SkillItem {
  name: string;
  icon: TechIconKey;
  description: string;
  /** Where this skill was used — only roles/projects listed on the résumé. */
  usedIn: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  blurb: string;
  items: SkillItem[];
}

export interface Metric {
  id: string;
  label: string;
  /** null hides the metric. "auto-years" derives years from experienceStart. */
  value: number | "auto-years" | null;
  suffix?: string;
  note: string;
}

export interface Milestone {
  date: string; // "2023-05"
  title: string;
  detail: string;
}

export interface Certification {
  name: string;
  issuer: string;
  credentialId?: string;
  url?: string;
  issued?: string;
  expires?: string | null;
  period?: string;
  status: "earned" | "in-progress";
}

export interface LearningGoal {
  name: string;
  detail: string;
}

export interface EducationEntry {
  institution: string;
  qualification: string;
  period: string;
  grade?: string;
  location?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "live" | "repo" | "case-study";
}

export interface DiagramNode {
  id: string;
  label: string;
  sub?: string;
  col: number;
  row: number;
  tone?: "client" | "server" | "data" | "edge" | "neutral";
}

export interface ProjectDiagram {
  caption: string;
  nodes: DiagramNode[];
  edges: Array<[string, string, string?]>;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  kind: "Professional" | "Personal";
  organisation?: string;
  period: string;
  year: number;
  status: string;
  featured: boolean;
  illustration: "kido" | "gyde" | "movify" | "portfolio";
  summary: string;
  stack: string[];
  links: ProjectLink[];
  /** Case-study sections. Any empty section is hidden on the site. */
  overview: string;
  problem?: string;
  challenge?: string;
  contribution?: string[];
  approach?: string[];
  security?: string[];
  tradeoffs?: string[];
  lessons?: string[];
  outcome?: string[];
  future?: string[];
  architecture?: ProjectDiagram;
}

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  tags: string[];
  featured: boolean;
  status: "draft" | "published";
  readingTime: string;
  words: number;
}

export interface Heading {
  depth: 2 | 3;
  text: string;
  id: string;
}
