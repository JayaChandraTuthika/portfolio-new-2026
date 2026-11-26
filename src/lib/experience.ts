import { cacheLife } from "next/cache";
import { profile } from "@/config/portfolio";

/** Whole years since `experienceStart`, refreshed daily. */
export async function getYearsOfExperience(): Promise<number> {
  "use cache";
  cacheLife("days");
  const [y, m] = profile.experienceStart.split("-").map(Number);
  const now = new Date();
  const months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m);
  return Math.max(0, Math.floor(months / 12));
}

/** "YYYY-MM" for the current month, used to compute "Present" durations. */
export async function getCurrentYearMonth(): Promise<string> {
  "use cache";
  cacheLife("days");
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}
