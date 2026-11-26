import { About } from "@/components/sections/about";
import { Architecture } from "@/components/sections/architecture";
import { BlogTeaser } from "@/components/sections/blog-teaser";
import { Contact } from "@/components/sections/contact";
import { Credentials } from "@/components/sections/credentials";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Impact } from "@/components/sections/impact";
import { ProjectsShowcase } from "@/components/sections/projects-showcase";
import { Skills } from "@/components/sections/skills";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { TechIconSprite } from "@/components/ui/tech-icon";
import { marqueeTech, skillCategories } from "@/config/portfolio";

export default function HomePage() {
  return (
    <>
      <TechIconSprite
        names={[...marqueeTech, ...skillCategories.flatMap((c) => c.items.map((i) => i.icon))]}
      />
      <Hero />
      <TechMarquee />
      <About />
      <Impact />
      <Experience />
      <Skills />
      <ProjectsShowcase />
      <Architecture />
      <Credentials />
      <BlogTeaser />
      <Contact />
    </>
  );
}
