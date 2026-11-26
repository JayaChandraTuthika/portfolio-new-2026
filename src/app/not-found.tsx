import { ArrowLeft, Search } from "lucide-react";
import Link from "next/link";
import { Aurora, GridBackdrop } from "@/components/animations/backgrounds";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-[80svh] place-items-center overflow-hidden px-5 pt-24">
      <Aurora />
      <GridBackdrop />
      <div className="relative max-w-xl text-center">
        <p className="enter font-mono text-sm text-accent-text" style={{ ["--d" as string]: 0 }}>
          HTTP 404 · route not found
        </p>
        <h1
          className="enter mt-4 font-display text-7xl font-semibold tracking-[-0.05em] sm:text-9xl"
          style={{ ["--d" as string]: 80 }}
        >
          <span className="text-gradient">404</span>
        </h1>
        <div
          className="enter mx-auto mt-6 max-w-md rounded-xl border border-border bg-[#0b0f19] p-4 text-left font-mono text-xs text-slate-300"
          style={{ ["--d" as string]: 160 }}
        >
          <p>
            <span className="text-emerald-400">$</span> curl -I {"<this page>"}
          </p>
          <p className="mt-1 text-rose-300">HTTP/1.1 404 Not Found</p>
          <p className="mt-1 text-slate-400">{"// It may have moved, or never existed."}</p>
        </div>
        <div className="enter mt-8 flex flex-wrap justify-center gap-3" style={{ ["--d" as string]: 240 }}>
          <Button asChild>
            <Link href="/">
              <ArrowLeft /> Back home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/projects">
              <Search /> Browse projects
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
