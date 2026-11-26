import type { Metadata } from "next";
import { Architecture } from "@/components/sections/architecture";

export const metadata: Metadata = {
  title: "Inside the Stack — interactive architecture playground",
  description:
    "Interactive, simulated architecture diagrams: the MERN request lifecycle, Next.js rendering, component systems, a learning platform and this site's contact pipeline.",
  alternates: { canonical: "/architecture" },
};

export default function ArchitecturePage() {
  return (
    <div className="pt-16">
      <Architecture headingAs="h1" />
    </div>
  );
}
