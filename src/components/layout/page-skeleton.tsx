/** Loading skeleton for case studies and articles (shown while URL-specific content streams in). */
export function PageSkeleton({ variant = "project" }: { variant?: "project" | "article" }) {
  const bar = "animate-pulse rounded-lg bg-card-2";
  return (
    <div className="container-page pt-32 pb-16 sm:pt-40" aria-busy="true" aria-label="Loading">
      <div className={variant === "article" ? "mx-auto max-w-3xl" : undefined}>
        <div className={`${bar} h-3 w-40`} />
        <div className={`${bar} mt-8 h-3 w-28`} />
        <div className={`${bar} mt-5 h-12 w-3/4 max-w-2xl`} />
        <div className={`${bar} mt-5 h-5 w-1/2 max-w-xl`} />
        {variant === "project" ? (
          <div className={`${bar} mt-12 aspect-[16/7] w-full rounded-3xl`} />
        ) : (
          <div className="mt-12 space-y-3">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className={`${bar} h-4`} style={{ width: `${70 + ((i * 13) % 30)}%` }} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
