import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/content/projects";

/**
 * Returns a real 404 status for unknown case-study slugs.
 * (With Cache Components, `dynamicParams = false` isn't available, so unknown
 * params would otherwise stream a "soft 404" with a 200 status.)
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (!slug || projects.some((p) => p.slug === slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/__not-found", request.url), { status: 404 });
}

export const config = {
  matcher: ["/projects/:slug"],
};
