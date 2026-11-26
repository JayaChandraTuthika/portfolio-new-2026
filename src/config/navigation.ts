export interface NavItem {
  label: string;
  href: string;
  /** Section id on the home page, used for the active-section indicator. */
  section?: string;
}

export const mainNav: NavItem[] = [
  { label: "Home", href: "/", section: "home" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Experience", href: "/#experience", section: "experience" },
  { label: "Skills", href: "/#skills", section: "skills" },
  { label: "Projects", href: "/#projects", section: "projects" },
  { label: "Architecture", href: "/#architecture", section: "architecture" },
  { label: "Certifications", href: "/#certifications", section: "certifications" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact", section: "contact" },
];

/** Dedicated, shareable pages (used in the footer and command palette). */
export const pages: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "All projects", href: "/projects" },
  { label: "Inside the Stack", href: "/architecture" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
