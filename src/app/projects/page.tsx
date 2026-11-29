import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectExplorer } from "@/components/projects/project-explorer";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies: Horizon (OSINT platform), AUTH-MS, Morecambe FC website & CMS, Sikh Channel, Kidolearning & Kidoschool and the Gyde website.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const items = projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category,
    kind: p.kind,
    text: `${p.title} ${p.category} ${p.summary} ${p.stack.join(" ")} ${p.organisation ?? ""}`,
    node: <ProjectCard project={p} />,
  }));

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        eyebrow="<Projects />"
        title="Projects & case studies"
        description="Professional products I've worked on — with the problem, the key features, my contribution and the architecture behind each."
      />
      <div className="container-page pb-16">
        <ProjectExplorer projects={items} />
      </div>
    </>
  );
}
