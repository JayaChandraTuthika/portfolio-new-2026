import { experience, profile, skillCategories } from "@/config/portfolio";
import { siteConfig } from "@/config/site";
import type { PostMeta, Project } from "@/types";

export function personJsonLd() {
  const current = experience.find((e) => e.end === null);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: siteConfig.name,
    givenName: profile.firstName,
    familyName: profile.lastName,
    url: siteConfig.url,
    email: `mailto:${siteConfig.email}`,
    jobTitle: siteConfig.role,
    description: profile.summary,
    image: `${siteConfig.url}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      addressRegion: siteConfig.location.region,
      addressCountry: "IN",
    },
    worksFor: current ? { "@type": "Organization", name: current.company } : undefined,
    alumniOf: [{ "@type": "CollegeOrUniversity", name: "Sagi Rama Krishnam Raju Engineering College" }],
    knowsAbout: skillCategories.flatMap((c) => c.items.map((i) => i.name)),
    knowsLanguage: ["English", "Hindi", "Telugu"],
    sameAs: siteConfig.socials.filter((s) => s.id !== "email").map((s) => s.href),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: `${siteConfig.name} — Portfolio`,
    author: { "@id": `${siteConfig.url}/#person` },
    inLanguage: "en",
  };
}

export function projectJsonLd(p: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    headline: p.tagline,
    description: p.summary,
    url: `${siteConfig.url}/projects/${p.slug}`,
    author: { "@id": `${siteConfig.url}/#person` },
    creator: { "@type": "Person", name: siteConfig.name },
    dateCreated: String(p.year),
    keywords: p.stack.join(", "),
    genre: p.category,
  };
}

export function articleJsonLd(meta: PostMeta) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    dateModified: meta.updated ?? meta.date,
    url: `${siteConfig.url}/blog/${meta.slug}`,
    image: `${siteConfig.url}/blog/${meta.slug}/opengraph-image`,
    author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
    keywords: meta.tags.join(", "),
    articleSection: meta.category,
    wordCount: meta.words,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteConfig.url}${it.path}`,
    })),
  };
}
