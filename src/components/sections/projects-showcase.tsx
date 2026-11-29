import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/layout/section-heading";
import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { projects } from "@/content/projects";

const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5",
];

export function ProjectsShowcase() {
  const featured = projects.filter((p) => p.featured).slice(0, 6);
  return (
    <section id="projects" aria-label="Projects" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            tag="Projects"
            title="Selected work, shipped to real users."
            description="Six professional products — an OSINT platform, an auth microservice, a football club's website and CMS, a digital media platform, an LMS and a product website. Each one has a case study."
          />
          <Reveal>
            <Button asChild variant="outline">
              <Link href="/projects">
                All projects <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08} className={spans[i % spans.length]}>
              <ProjectCard project={p} large={spans[i % spans.length] === "lg:col-span-7"} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
