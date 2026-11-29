import type { Project } from "@/types";
import { authMs } from "./auth-ms";
import { gydeWebsite } from "./gyde-website";
import { horizonOsintPlatform } from "./horizon-osint-platform";
import { kidoLearningPlatform } from "./kido-learning-platform";
import { morecambeFc } from "./morecambe-fc";
import { sikhChannel } from "./sikh-channel";

/**
 * Display order on the site (same order as the résumé).
 * Add a new file and list it here to publish a project; see ./archive for retired ones.
 */
export const projects: Project[] = [
  horizonOsintPlatform,
  authMs,
  morecambeFc,
  sikhChannel,
  kidoLearningPlatform,
  gydeWebsite,
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectCategories(): string[] {
  return Array.from(new Set(projects.map((p) => p.category)));
}
