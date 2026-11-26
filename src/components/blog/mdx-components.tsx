import { Info, Lightbulb, TriangleAlert } from "lucide-react";
import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import { cn } from "@/lib/utils";
import { CodeBlock } from "./code-block";

function Callout({
  type = "note",
  children,
}: {
  type?: "note" | "tip" | "warning";
  children: React.ReactNode;
}) {
  const Icon = type === "tip" ? Lightbulb : type === "warning" ? TriangleAlert : Info;
  return (
    <aside
      className={cn(
        "my-7 flex gap-3 rounded-xl border p-4 text-[0.95rem] [&>div>p]:my-0",
        type === "note" && "border-primary/25 bg-primary/[0.06]",
        type === "tip" && "border-success/25 bg-success/[0.06]",
        type === "warning" && "border-warning/30 bg-warning/[0.08]",
      )}
    >
      <Icon
        className={cn(
          "mt-1 size-4 shrink-0",
          type === "note" && "text-accent-text",
          type === "tip" && "text-success-text",
          type === "warning" && "text-warning",
        )}
        aria-hidden
      />
      <div>{children}</div>
    </aside>
  );
}

export const mdxComponents: MDXComponents = {
  a: ({ href = "", children, ...props }) =>
    href.startsWith("/") || href.startsWith("#") ? (
      <Link href={href} {...props}>
        {children}
      </Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    ),
  pre: (props) => <CodeBlock {...props} />,
  table: (props) => (
    <div className="my-7 overflow-x-auto rounded-xl border border-border">
      <table {...props} />
    </div>
  ),
  Callout,
};
