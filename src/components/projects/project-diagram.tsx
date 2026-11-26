import type { ProjectDiagram as Diagram } from "@/types";

const tones = {
  client: "var(--primary)",
  server: "var(--secondary)",
  data: "var(--success)",
  edge: "var(--muted)",
  neutral: "var(--border-strong)",
} as const;

const W = 150;
const H = 54;
const COL = 205;
const ROW = 84;

/** Lightweight, server-rendered architecture diagram with animated connectors. */
export function ProjectDiagram({ diagram }: { diagram: Diagram }) {
  const cols = Math.max(...diagram.nodes.map((n) => n.col)) + 1;
  const rows = Math.max(...diagram.nodes.map((n) => n.row)) + 1;
  const width = (cols - 1) * COL + W + 20;
  const height = (rows - 1) * ROW + H + 20;
  const pos = Object.fromEntries(
    diagram.nodes.map((n) => [n.id, { x: 10 + n.col * COL, y: 10 + n.row * ROW }]),
  );

  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="overflow-x-auto bg-dots p-4 sm:p-6">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="mx-auto h-auto max-w-full min-w-[560px]"
          role="img"
          aria-label={`Architecture diagram: ${diagram.nodes.map((n) => n.label).join(", ")}`}
        >
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M0 0 10 5 0 10z" fill="var(--subtle)" />
            </marker>
          </defs>
          {diagram.edges.map(([a, b, label], i) => {
            const s = pos[a];
            const t = pos[b];
            if (!s || !t) return null;
            const x1 = s.x + W;
            const y1 = s.y + H / 2;
            const x2 = t.x;
            const y2 = t.y + H / 2;
            const mx = (x1 + x2) / 2;
            const d = `M${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2 - 2} ${y2}`;
            return (
              <g key={i}>
                <path
                  d={d}
                  fill="none"
                  stroke="var(--border-strong)"
                  strokeWidth="1.5"
                  markerEnd="url(#arrow)"
                />
                <path
                  d={d}
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="1.5"
                  strokeDasharray="4 10"
                  className="animate-dash"
                  opacity="0.7"
                />
                {label && (
                  <text
                    x={mx}
                    y={(y1 + y2) / 2 - 6}
                    textAnchor="middle"
                    fontSize="10"
                    fill="var(--subtle)"
                    fontFamily="var(--font-mono)"
                  >
                    {label}
                  </text>
                )}
              </g>
            );
          })}
          {diagram.nodes.map((n) => {
            const p = pos[n.id];
            const c = tones[n.tone ?? "neutral"];
            return (
              <g key={n.id}>
                <rect
                  x={p.x}
                  y={p.y}
                  width={W}
                  height={H}
                  rx="10"
                  fill="var(--bg-elevated)"
                  stroke={c}
                  strokeWidth="1.3"
                />
                <rect x={p.x} y={p.y + 12} width="3" height={H - 24} rx="1.5" fill={c} />
                <text
                  x={p.x + 14}
                  y={p.y + (n.sub ? 23 : 31)}
                  fontSize="12.5"
                  fontWeight="600"
                  fill="var(--fg)"
                  fontFamily="var(--font-sans)"
                >
                  {n.label}
                </text>
                {n.sub && (
                  <text
                    x={p.x + 14}
                    y={p.y + 40}
                    fontSize="10"
                    fill="var(--subtle)"
                    fontFamily="var(--font-mono)"
                  >
                    {n.sub}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="border-t border-border px-5 py-3 font-mono text-[0.7rem] text-subtle">
        {diagram.caption}
      </figcaption>
    </figure>
  );
}
