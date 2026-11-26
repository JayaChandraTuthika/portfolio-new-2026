import { profile } from "@/config/portfolio";
import { siteConfig } from "@/config/site";
import { ogSize, renderOg } from "@/lib/og";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({ eyebrow: "<Portfolio />", title: profile.headline.join(" "), subtitle: profile.tagline });
}
