import type { Project } from "@/types";
import { gydeWebsite } from "./gyde-website";
import { kidoLearningPlatform } from "./kido-learning-platform";
import { movify } from "./movify";
import { portfolio2026 } from "./portfolio-2026";

/** Display order on the site. Add a new file and list it here to publish a project. */
export const projects: Project[] = [kidoLearningPlatform, gydeWebsite, movify, portfolio2026];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectCategories(): string[] {
  return Array.from(new Set(projects.map((p) => p.category)));
}
