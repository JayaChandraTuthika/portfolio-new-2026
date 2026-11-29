import { cn } from "@/lib/utils";

/**
 * Static isometric illustration of the full stack (UI → API → Data).
 * Rendered on the server: it's the instant first paint for the hero, the fallback
 * for reduced-motion / low-power devices, and what you see if WebGL is unavailable.
 */

const CX = 232;
const S = 112; // iso scale
const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;

type P = [number, number];

function iso(x: number, z: number, cy: number, h = 0): P {
  return [CX + (x - z) * COS * S, cy + (x + z) * SIN * S - h];
}

const pts = (arr: P[]) => arr.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

function Slab({ cy, tone, label, tech }: { cy: number; tone: string; label: string; tech: string }) {
  const t = 9;
  const top = [iso(-1, -1, cy), iso(1, -1, cy), iso(1, 1, cy), iso(-1, 1, cy)];
  const left = [
    iso(-1, 1, cy),
    iso(1, 1, cy),
    [iso(1, 1, cy)[0], iso(1, 1, cy)[1] + t],
    [iso(-1, 1, cy)[0], iso(-1, 1, cy)[1] + t],
  ] as P[];
  const right = [
    iso(1, -1, cy),
    iso(1, 1, cy),
    [iso(1, 1, cy)[0], iso(1, 1, cy)[1] + t],
    [iso(1, -1, cy)[0], iso(1, -1, cy)[1] + t],
  ] as P[];
  const [rx, ry] = iso(1, -1, cy);
  const grid: React.ReactNode[] = [];
  for (let i = -0.5; i <= 0.5; i += 0.5) {
    grid.push(<polyline key={`a${i}`} points={pts([iso(i, -1, cy), iso(i, 1, cy)])} />);
    grid.push(<polyline key={`b${i}`} points={pts([iso(-1, i, cy), iso(1, i, cy)])} />);
  }
  return (
    <g>
      <polygon points={pts(left)} fill="var(--card-2)" stroke={tone} strokeOpacity="0.35" />
      <polygon points={pts(right)} fill="var(--card-2)" stroke={tone} strokeOpacity="0.35" />
      <polygon
        points={pts(top)}
        fill="var(--card)"
        fillOpacity="0.86"
        stroke={tone}
        strokeOpacity="0.75"
        strokeWidth="1.2"
      />
      <g
        stroke="var(--grid-line)"
        strokeWidth="1"
        fill="none"
        style={{ stroke: "var(--border-strong)", strokeOpacity: 0.5 }}
      >
        {grid}
      </g>
      <g transform={`translate(${rx + 14} ${ry - 6})`} className="font-mono">
        <text fontSize="11" fontWeight="600" fill={tone} letterSpacing="1.5">
          {label}
        </text>
        <text y="16" fontSize="10.5" fill="var(--muted)">
          {tech}
        </text>
      </g>
    </g>
  );
}

function Cube({
  x,
  z,
  cy,
  size = 0.17,
  height = 22,
  tone,
}: {
  x: number;
  z: number;
  cy: number;
  size?: number;
  height?: number;
  tone: string;
}) {
  const a = iso(x - size, z - size, cy, height);
  const b = iso(x + size, z - size, cy, height);
  const c = iso(x + size, z + size, cy, height);
  const d = iso(x - size, z + size, cy, height);
  const c0 = iso(x + size, z + size, cy);
  const d0 = iso(x - size, z + size, cy);
  const b0 = iso(x + size, z - size, cy);
  return (
    <g>
      <polygon points={pts([d, c, c0, d0])} fill={tone} fillOpacity="0.55" />
      <polygon points={pts([b, c, c0, b0])} fill={tone} fillOpacity="0.35" />
      <polygon points={pts([a, b, c, d])} fill={tone} fillOpacity="0.95" />
    </g>
  );
}

function Db({ x, z, cy, tone }: { x: number; z: number; cy: number; tone: string }) {
  const [px, py] = iso(x, z, cy);
  return (
    <g>
      {[0, 12, 24].map((o) => (
        <g key={o}>
          <path d={`M ${px - 22} ${py - o - 4} v 8 a 22 9 0 0 0 44 0 v -8`} fill={tone} fillOpacity="0.4" />
          <ellipse cx={px} cy={py - o - 4} rx="22" ry="9" fill={tone} fillOpacity="0.9" />
        </g>
      ))}
    </g>
  );
}

export function StackIllustration({ className }: { className?: string }) {
  const layers = { ui: 150, api: 285, data: 420 };
  const ui = "var(--accent-text)";
  const api = "var(--secondary)";
  const data = "var(--success)";

  const uiNodes: P[] = [
    [-0.55, -0.35],
    [0, -0.35],
    [0.55, -0.35],
    [-0.55, 0.35],
    [0, 0.35],
    [0.55, 0.35],
  ];
  const apiNodes: P[] = [
    [-0.45, 0],
    [0.1, -0.3],
    [0.45, 0.3],
  ];
  const dbNodes: P[] = [
    [-0.25, -0.2],
    [0.35, 0.25],
  ];
  const links: Array<[P, number, P, number, string]> = [
    [uiNodes[0], layers.ui, apiNodes[0], layers.api, ui],
    [uiNodes[4], layers.ui, apiNodes[0], layers.api, ui],
    [uiNodes[1], layers.ui, apiNodes[1], layers.api, ui],
    [uiNodes[5], layers.ui, apiNodes[2], layers.api, ui],
    [apiNodes[0], layers.api, dbNodes[0], layers.data, api],
    [apiNodes[1], layers.api, dbNodes[0], layers.data, api],
    [apiNodes[2], layers.api, dbNodes[1], layers.data, api],
  ];

  return (
    <svg
      viewBox="0 0 640 560"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label="Illustration of a full-stack application: a UI layer built with React, Next.js and Angular, an API layer with Node.js and Express, and a data layer with MongoDB."
    >
      <Slab cy={layers.data} tone={data} label="DATA" tech="PostgreSQL · MongoDB" />
      {dbNodes.map(([x, z], i) => (
        <Db key={i} x={x} z={z} cy={layers.data} tone={data} />
      ))}

      <Slab cy={layers.api} tone={api} label="API" tech="Node.js · Express · REST" />
      {apiNodes.map(([x, z], i) => (
        <Cube key={i} x={x} z={z} cy={layers.api} size={0.14} height={30} tone={api} />
      ))}

      <g strokeWidth="1.4" fill="none" strokeLinecap="round">
        {links.map(([a, ya, b, yb, tone], i) => {
          const [x1, y1] = iso(a[0], a[1], ya);
          const [x2, y2] = iso(b[0], b[1], yb);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={tone}
              strokeOpacity="0.7"
              strokeDasharray="3 6"
              className="animate-dash"
              style={{ animationDuration: `${1.2 + (i % 3) * 0.35}s` }}
            />
          );
        })}
      </g>

      <Slab cy={layers.ui} tone={ui} label="UI" tech="React · Next.js · Angular" />
      {uiNodes.map(([x, z], i) => (
        <Cube key={i} x={x} z={z} cy={layers.ui} tone={i % 2 ? "var(--primary)" : ui} />
      ))}
    </svg>
  );
}
