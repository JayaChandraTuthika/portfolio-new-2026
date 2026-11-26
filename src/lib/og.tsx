import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const ogSize = { width: 1200, height: 630 };

async function fonts() {
  const dir = join(process.cwd(), "src", "assets", "og");
  const [regular, semibold, mono] = await Promise.all([
    readFile(join(dir, "Geist-Regular.ttf")),
    readFile(join(dir, "Geist-SemiBold.ttf")),
    readFile(join(dir, "GeistMono-Medium.ttf")),
  ]);
  return [
    { name: "Geist", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Geist", data: semibold, weight: 600 as const, style: "normal" as const },
    { name: "GeistMono", data: mono, weight: 500 as const, style: "normal" as const },
  ];
}

/** Shared dynamic Open Graph card, in the site's dark theme. */
export async function renderOg({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#080b12",
        backgroundImage:
          "radial-gradient(circle at 15% 10%, rgba(99,102,241,0.35), transparent 45%), radial-gradient(circle at 90% 90%, rgba(34,211,238,0.22), transparent 45%)",
        color: "#f8fafc",
        fontFamily: "Geist",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              border: "2px solid #6366f1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 600,
              color: "#a5b4fc",
              background: "#141b29",
            }}
          >
            {siteConfig.initials}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 26, fontWeight: 600 }}>{siteConfig.name}</div>
            <div style={{ fontSize: 18, color: "#94a3b8", fontFamily: "GeistMono" }}>{siteConfig.role}</div>
          </div>
        </div>
        <div style={{ fontSize: 18, color: "#67e8f9", fontFamily: "GeistMono" }}>{eyebrow}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            fontSize: title.length > 48 ? 58 : 72,
            fontWeight: 600,
            lineHeight: 1.04,
            letterSpacing: -2.5,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div style={{ fontSize: 26, color: "#94a3b8", maxWidth: 950, lineHeight: 1.35 }}>{subtitle}</div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: "GeistMono",
          fontSize: 18,
          color: "#64748b",
        }}
      >
        <div>{siteConfig.url.replace(/^https?:\/\//, "")}</div>
        <div style={{ display: "flex", gap: 10 }}>
          <span style={{ color: "#818cf8" }}>React</span>·<span style={{ color: "#22d3ee" }}>Next.js</span>·
          <span style={{ color: "#10b981" }}>Node.js</span>
        </div>
      </div>
    </div>,
    { ...ogSize, fonts: await fonts() },
  );
}
