import type { Metadata } from "next";
import { About } from "@/components/sections/about";
import { Impact } from "@/components/sections/impact";
import { profile } from "@/config/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: `${profile.about.intro} ${profile.summary}`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="pt-16">
      <About headingAs="h1" />
      <Impact />
    </div>
  );
}
