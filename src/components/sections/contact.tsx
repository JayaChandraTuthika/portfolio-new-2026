import { ArrowUpRight, FileDown, MapPin } from "lucide-react";
import { Aurora, NetworkLines } from "@/components/animations/backgrounds";
import { Reveal } from "@/components/animations/reveal";
import { ContactForm } from "@/components/contact/contact-form";
import { CopyEmail } from "@/components/contact/copy-email";
import { SectionHeading } from "@/components/layout/section-heading";
import { SocialIcon } from "@/components/ui/social-icon";
import { siteConfig } from "@/config/site";

export function Contact({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative isolate scroll-mt-24 overflow-hidden py-24 sm:py-32"
    >
      <Aurora intensity={0.8} />
      <NetworkLines className="[mask-image:linear-gradient(to_bottom,black,transparent_70%)] opacity-50" />
      <div className="relative container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            as={headingAs}
            index="08"
            tag="Contact"
            title="Let's build something people enjoy using."
            description="Hiring for a front-end or full-stack role, or have a project in mind? Send a message — I read every one."
          />
          <Reveal delay={0.15}>
            <ul className="mt-10 space-y-3">
              <li className="flex items-center justify-between gap-3 rounded-2xl p-4 card-surface">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm text-fg hover:text-accent-text"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-accent-text">
                    <SocialIcon id="email" className="size-4" />
                  </span>
                  <span className="truncate">{siteConfig.email}</span>
                </a>
                <CopyEmail email={siteConfig.email} />
              </li>
              {siteConfig.socials
                .filter((s) => s.id !== "email")
                .map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-2xl p-4 text-sm card-surface transition-colors hover:border-border-strong"
                    >
                      <span className="flex items-center gap-3">
                        <span className="grid size-9 place-items-center rounded-xl bg-card-2 text-fg">
                          <SocialIcon id={s.id} className="size-4" />
                        </span>
                        <span>
                          <span className="block font-medium text-fg">{s.label}</span>
                          <span className="block font-mono text-xs text-subtle">{s.handle}</span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-4 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                        aria-hidden
                      />
                    </a>
                  </li>
                ))}
              <li>
                <a
                  href={siteConfig.resume.href}
                  download={siteConfig.resume.fileName}
                  className="group flex items-center justify-between gap-3 rounded-2xl p-4 text-sm card-surface transition-colors hover:border-border-strong"
                >
                  <span className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-xl bg-card-2 text-fg">
                      <FileDown className="size-4" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-medium text-fg">Résumé</span>
                      <span className="block font-mono text-xs text-subtle">PDF download</span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 text-subtle" aria-hidden />
                </a>
              </li>
            </ul>
            <p className="mt-6 flex items-center gap-2 font-mono text-xs text-subtle">
              <MapPin className="size-3.5" aria-hidden /> {siteConfig.location.display} ·{" "}
              {siteConfig.location.coordinates}
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <div className="rounded-3xl p-6 shadow-float glass sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <p className="font-display text-xl font-semibold tracking-tight">Send a message</p>
                <span className="font-mono text-[0.68rem] text-subtle">POST /api/contact</span>
              </div>
              <ContactForm email={siteConfig.email} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
