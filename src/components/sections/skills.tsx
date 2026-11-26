import { SectionHeading } from "@/components/layout/section-heading";
import { TechIcon } from "@/components/ui/tech-icon";
import { skillCategories, softSkills } from "@/config/portfolio";
import { SkillsExplorer, type ExplorerCategory } from "./skills-explorer";

export function Skills() {
  const categories: ExplorerCategory[] = skillCategories.map((c) => ({
    id: c.id,
    title: c.title,
    blurb: c.blurb,
    items: c.items.map((i) => ({
      name: i.name,
      description: i.description,
      usedIn: i.usedIn,
      icon: <TechIcon sprite name={i.icon} className="size-[18px]" />,
    })),
  }));

  return (
    <section id="skills" aria-label="Skills" className="relative scroll-mt-24 py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-dots mask-fade-y opacity-60"
      />
      <div className="container-page">
        <SectionHeading
          index="03"
          tag="Skills"
          title="A toolkit that spans the whole request."
          description="From the component a user taps to the query that answers it. Filter by layer, then open any tool for context."
        />
        <div className="mt-12">
          <SkillsExplorer categories={categories} softSkills={softSkills} />
        </div>
      </div>
    </section>
  );
}
