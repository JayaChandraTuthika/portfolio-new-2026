import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/content/projects";
import { getPost } from "@/lib/blog";

/**
 * Returns a real 404 status for unknown case-study / article slugs.
 * (With Cache Components, `dynamicParams = false` isn't available, so unknown
 * params would otherwise stream a "soft 404" with a 200 status.)
 */
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (!slug) return NextResponse.next();

  const known =
    section === "projects"
      ? projects.some((p) => p.slug === slug)
      : section === "blog"
        ? Boolean(getPost(slug))
        : true;

  if (known) return NextResponse.next();
  return NextResponse.rewrite(new URL("/__not-found", request.url), { status: 404 });
}

export const config = {
  matcher: ["/projects/:slug", "/blog/:slug"],
};
