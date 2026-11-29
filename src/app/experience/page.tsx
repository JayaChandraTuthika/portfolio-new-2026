import type { Metadata } from "next";
import { Credentials } from "@/components/sections/credentials";
import { Experience } from "@/components/sections/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work experience of Purna Sri Jayachandra — Full Stack Engineer at Infosec K2K and Full Stack Web Developer at DAI Labs (Gyde).",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <div className="pt-16">
      <Experience headingAs="h1" />
      <Credentials />
    </div>
  );
}
