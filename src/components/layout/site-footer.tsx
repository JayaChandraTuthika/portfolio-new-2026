import { ArrowUpRight } from "lucide-react";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { Monogram } from "@/components/ui/monogram";
import { SocialIcon } from "@/components/ui/social-icon";
import { mainNav, pages } from "@/config/navigation";
import { profile } from "@/config/portfolio";
import { siteConfig } from "@/config/site";

async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getYear();
  return (
    <footer className="relative mt-24 border-t border-border">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
      />
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Home">
            <Monogram className="size-10" title="" />
            <span className="font-display text-lg font-semibold tracking-tight">{siteConfig.name}</span>
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-muted">{profile.tagline}</p>
          <p className="mt-6 font-mono text-xs text-subtle">
            {siteConfig.location.display} · {siteConfig.location.coordinates}
          </p>
        </div>

        <FooterColumn title="Sections">
          {mainNav.slice(1).map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="text-sm text-muted transition-colors hover:text-fg">
                {n.label}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Pages">
          {pages.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="text-sm text-muted transition-colors hover:text-fg">
                {p.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={siteConfig.resume.href}
              download={siteConfig.resume.fileName}
              className="text-sm text-muted transition-colors hover:text-fg"
            >
              Résumé (PDF)
            </a>
          </li>
        </FooterColumn>

        <FooterColumn title="Elsewhere">
          {siteConfig.socials.map((s) => (
            <li key={s.id}>
              <a
                href={s.href}
                {...(s.id !== "email" && { target: "_blank", rel: "noopener noreferrer" })}
                className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
              >
                <SocialIcon id={s.id} className="size-3.5" />
                {s.label}
                <ArrowUpRight
                  className="size-3 opacity-0 transition-opacity group-hover:opacity-100"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </FooterColumn>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-6 font-mono text-[0.7rem] text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Next.js · React · TypeScript · Tailwind CSS · Three.js</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-mono text-[0.68rem] tracking-[0.16em] text-subtle uppercase">{title}</h2>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}
