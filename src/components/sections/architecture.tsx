import { LazyPlayground } from "@/components/architecture/lazy-playground";
import { SectionHeading } from "@/components/layout/section-heading";

export function Architecture({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  return (
    <section id="architecture" aria-label="Inside the Stack" className="relative scroll-mt-24 py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[70%] bg-gradient-to-b from-primary/[0.04] to-transparent"
      />
      <div className="container-page">
        <SectionHeading
          as={headingAs}
          index="05"
          tag="InsideTheStack"
          title="Inside the Stack."
          description={
            <>
              Interactive diagrams of how the things I build actually work — pick a scenario, run a simulation
              and watch requests move through each layer. Drag nodes, zoom, or go full screen.
            </>
          }
        />
        <div className="mt-12">
          <LazyPlayground />
        </div>
      </div>
    </section>
  );
}
