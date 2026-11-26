import type { Metadata } from "next";
import { Contact } from "@/components/sections/contact";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} — full-stack developer.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pt-16">
      <Contact headingAs="h1" />
    </div>
  );
}
