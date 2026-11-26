import { cn } from "@/lib/utils";

/** Soft aurora blobs. Pure CSS, GPU-friendly, paused by reduced-motion rules. */
export function Aurora({ className, intensity = 1 }: { className?: string; intensity?: number }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className="absolute -top-[20%] -left-[10%] h-[60vmax] w-[60vmax] animate-aurora rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--glow-1), transparent 65%)", opacity: intensity }}
      />
      <div
        className="absolute top-[5%] -right-[15%] h-[50vmax] w-[50vmax] animate-aurora rounded-full blur-3xl [animation-delay:-6s]"
        style={{ background: "radial-gradient(circle, var(--glow-2), transparent 65%)", opacity: intensity }}
      />
      <div
        className="absolute bottom-[-30%] left-[30%] h-[40vmax] w-[40vmax] animate-aurora rounded-full blur-3xl [animation-delay:-12s]"
        style={{ background: "radial-gradient(circle, var(--glow-3), transparent 65%)", opacity: intensity }}
      />
    </div>
  );
}

export function GridBackdrop({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 bg-grid mask-radial", className)} />
  );
}

export function DotBackdrop({ className }: { className?: string }) {
  return <div aria-hidden className={cn("pointer-events-none absolute inset-0 bg-dots", className)} />;
}

/**
 * Animated connection lines — a lightweight SVG "network" used behind the contact section.
 */
export function NetworkLines({ className }: { className?: string }) {
  const nodes = [
    [80, 90],
    [260, 40],
    [430, 140],
    [620, 70],
    [820, 160],
    [1010, 60],
    [160, 260],
    [380, 320],
    [560, 250],
    [760, 330],
    [960, 280],
    [1120, 220],
  ] as const;
  const links: Array<[number, number]> = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [0, 6],
    [6, 7],
    [7, 8],
    [8, 2],
    [8, 9],
    [9, 4],
    [9, 10],
    [10, 11],
    [5, 11],
  ];
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 380"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    >
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="var(--border-strong)"
          strokeWidth="1"
          strokeDasharray="4 8"
          className="animate-dash"
          style={{ animationDuration: `${2 + (i % 4) * 0.6}s` }}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle
            cx={x}
            cy={y}
            r="3"
            fill={i % 3 === 0 ? "var(--primary)" : i % 3 === 1 ? "var(--secondary)" : "var(--success)"}
          />
          <circle cx={x} cy={y} r="9" fill="none" stroke="var(--border-strong)" />
        </g>
      ))}
    </svg>
  );
}
