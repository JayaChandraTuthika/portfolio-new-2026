import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/**
 * Custom, theme-aware project illustrations. Abstract by design — they depict the
 * kind of product, never real screens, data or proprietary UI.
 */

function Window({ children, title }: { children: React.ReactNode; title?: string }) {
  return (
    <g>
      <rect x="24" y="22" width="352" height="216" rx="12" fill="var(--card)" stroke="var(--border-strong)" />
      <path d="M24 34a12 12 0 0 1 12-12h328a12 12 0 0 1 12 12v12H24z" fill="var(--card-2)" />
      <circle cx="40" cy="34" r="3.5" fill="#ff5f57" />
      <circle cx="52" cy="34" r="3.5" fill="#febc2e" />
      <circle cx="64" cy="34" r="3.5" fill="#28c840" />
      {title && (
        <>
          <rect x="130" y="28" width="140" height="12" rx="6" fill="var(--bg)" stroke="var(--border)" />
          <text
            x="200"
            y="37.5"
            textAnchor="middle"
            fontSize="7"
            fill="var(--subtle)"
            fontFamily="var(--font-mono)"
          >
            {title}
          </text>
        </>
      )}
      {children}
    </g>
  );
}

function Kido() {
  const bars = [46, 70, 58, 88, 64, 96];
  return (
    <Window title="learning.platform">
      <rect x="24" y="46" width="70" height="192" fill="var(--card-2)" opacity="0.6" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x="36"
          y={62 + i * 22}
          width={i === 1 ? 46 : 38}
          height="8"
          rx="4"
          fill={i === 1 ? "var(--primary)" : "var(--border-strong)"}
        />
      ))}
      <rect x="108" y="60" width="120" height="10" rx="5" fill="var(--fg)" opacity="0.8" />
      <rect x="108" y="76" width="80" height="7" rx="3.5" fill="var(--border-strong)" />
      <g className="transition-transform duration-700 group-hover:-translate-y-1">
        <rect x="108" y="96" width="160" height="124" rx="10" fill="var(--bg)" stroke="var(--border)" />
        {bars.map((h, i) => (
          <rect
            key={i}
            x={124 + i * 22}
            y={206 - h}
            width="13"
            height={h}
            rx="3"
            fill={i === bars.length - 1 ? "var(--secondary)" : "var(--primary)"}
            opacity={0.35 + i * 0.12}
          />
        ))}
        <line x1="118" y1="207" x2="258" y2="207" stroke="var(--border-strong)" />
      </g>
      <g className="transition-transform duration-700 group-hover:translate-x-1 group-hover:-translate-y-2">
        <rect
          x="280"
          y="96"
          width="82"
          height="104"
          rx="8"
          fill="var(--card)"
          stroke="var(--border-strong)"
        />
        <rect x="292" y="110" width="44" height="7" rx="3.5" fill="var(--fg)" opacity="0.7" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x="292" y={126 + i * 12} width="34" height="5" rx="2.5" fill="var(--border-strong)" />
            <rect
              x="334"
              y={126 + i * 12}
              width="16"
              height="5"
              rx="2.5"
              fill="var(--success)"
              opacity="0.7"
            />
          </g>
        ))}
      </g>
      <g
        className="transition-transform duration-700 group-hover:rotate-6"
        style={{ transformOrigin: "336px 212px" }}
      >
        <path d="M326 214l-6 22 10-5 6 9 4-24z" fill="var(--primary)" opacity="0.85" />
        <path d="M346 214l6 22-10-5-6 9-4-24z" fill="var(--secondary)" opacity="0.85" />
        <circle cx="336" cy="210" r="14" fill="var(--warning)" opacity="0.9" />
        <circle cx="336" cy="210" r="8" fill="none" stroke="var(--card)" strokeWidth="2" />
      </g>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={118 + i * 14}
          cy="232"
          r="6"
          fill={["var(--primary)", "var(--secondary)", "var(--success)"][i]}
          stroke="var(--card)"
          strokeWidth="2"
        />
      ))}
    </Window>
  );
}

function Gyde() {
  return (
    <Window title="your-product.app">
      <rect x="44" y="62" width="150" height="14" rx="7" fill="var(--fg)" opacity="0.8" />
      <rect x="44" y="84" width="200" height="8" rx="4" fill="var(--border-strong)" />
      <rect x="44" y="98" width="170" height="8" rx="4" fill="var(--border-strong)" />
      <rect x="44" y="124" width="74" height="24" rx="12" fill="var(--primary)" />
      <rect x="126" y="124" width="74" height="24" rx="12" fill="none" stroke="var(--border-strong)" />
      <circle
        cx="81"
        cy="136"
        r="22"
        fill="none"
        stroke="var(--secondary)"
        strokeWidth="2"
        className="origin-[81px_136px] animate-pulse-ring"
      />
      <g className="transition-transform duration-700 group-hover:-translate-y-1.5">
        <path d="M86 166l-8 -10h16z" fill="var(--fg)" transform="rotate(180 86 161)" />
        <rect x="60" y="166" width="170" height="54" rx="10" fill="var(--fg)" />
        <text x="74" y="186" fontSize="9" fill="var(--bg)" fontFamily="var(--font-mono)">
          Step 2 of 4
        </text>
        <rect x="74" y="194" width="120" height="6" rx="3" fill="var(--bg)" opacity="0.5" />
        <rect x="74" y="205" width="90" height="6" rx="3" fill="var(--bg)" opacity="0.35" />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={198 + i * 7} cy="183" r="2.2" fill="var(--bg)" opacity={i === 1 ? 1 : 0.35} />
        ))}
      </g>
      <g opacity="0.9">
        <rect x="262" y="60" width="96" height="160" rx="10" fill="var(--card-2)" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <circle
              cx="278"
              cy={82 + i * 34}
              r="7"
              fill={i < 2 ? "var(--success)" : "var(--border-strong)"}
            />
            <rect x="292" y={78 + i * 34} width="52" height="7" rx="3.5" fill="var(--border-strong)" />
          </g>
        ))}
      </g>
    </Window>
  );
}

function Movify() {
  const posters = [
    ["var(--primary)", "var(--secondary)"],
    ["var(--success)", "var(--secondary)"],
    ["var(--warning)", "var(--primary)"],
    ["var(--secondary)", "var(--success)"],
  ];
  return (
    <Window title="movify">
      <rect x="44" y="58" width="190" height="16" rx="8" fill="var(--bg)" stroke="var(--border)" />
      <circle cx="56" cy="66" r="3.5" fill="none" stroke="var(--subtle)" strokeWidth="1.5" />
      <defs>
        {posters.map(([a, b], i) => (
          <linearGradient key={i} id={`mv-${i}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={a} />
            <stop offset="1" stopColor={b} />
          </linearGradient>
        ))}
        <linearGradient id="mv-hero" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--fg)" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <g
        className="transition-transform duration-700 group-hover:scale-[1.02]"
        style={{ transformOrigin: "120px 150px" }}
      >
        <rect x="44" y="86" width="150" height="132" rx="10" fill="url(#mv-hero)" opacity="0.85" />
        <circle cx="119" cy="146" r="17" fill="var(--card)" opacity="0.92" />
        <path d="M114 137v18l14-9z" fill="var(--primary)" />
        <rect x="56" y="196" width="80" height="8" rx="4" fill="var(--card)" opacity="0.8" />
      </g>
      {posters.map((_, i) => (
        <g
          key={i}
          className="transition-transform duration-700 group-hover:-translate-y-1"
          style={{ transitionDelay: `${i * 60}ms` }}
        >
          <rect
            x={206 + (i % 2) * 80}
            y={86 + Math.floor(i / 2) * 68}
            width="70"
            height="60"
            rx="8"
            fill={`url(#mv-${i})`}
            opacity="0.75"
          />
        </g>
      ))}
    </Window>
  );
}

function Portfolio() {
  const layer = (y: number, color: string, w = 1) => (
    <polygon
      points={`200,${y - 34 * w} ${276 * w + 200 * (1 - w)},${y} 200,${y + 34 * w} ${124 * w + 200 * (1 - w)},${y}`}
      fill="var(--card)"
      stroke={color}
      strokeWidth="1.5"
    />
  );
  return (
    <g>
      <rect
        x="24"
        y="22"
        width="352"
        height="216"
        rx="12"
        fill="var(--card-2)"
        stroke="var(--border-strong)"
      />
      <g className="transition-transform duration-700 group-hover:-translate-y-2">
        {layer(176, "var(--success)")}
      </g>
      <g className="transition-transform duration-700 group-hover:-translate-y-1">
        {layer(140, "var(--secondary)")}
      </g>
      {layer(104, "var(--primary)")}
      {[
        [176, 96],
        [200, 108],
        [224, 96],
      ].map(([x, y], i) => (
        <rect
          key={i}
          x={x - 8}
          y={y - 8}
          width="16"
          height="10"
          rx="2"
          fill="var(--primary)"
          opacity={0.6 + i * 0.15}
        />
      ))}
      <g fontFamily="var(--font-mono)" fontSize="10">
        <text x="44" y="56" fill="var(--accent-text)">
          {"<Portfolio"}
        </text>
        <text x="58" y="72" fill="var(--muted)">
          {'theme="system"'}
        </text>
        <text x="58" y="88" fill="var(--muted)">
          {'rendering="ppr"'}
        </text>
        <text x="44" y="104" fill="var(--accent-text)">
          {"/>"}
        </text>
      </g>
      <rect x="292" y="198" width="64" height="20" rx="10" fill="var(--fg)" />
      <text x="324" y="211.5" textAnchor="middle" fontSize="8" fill="var(--bg)" fontFamily="var(--font-mono)">
        ⌘ K
      </text>
    </g>
  );
}

const map = { kido: Kido, gyde: Gyde, movify: Movify, portfolio: Portfolio } as const;

export function ProjectIllustration({
  kind,
  className,
  title,
}: {
  kind: Project["illustration"];
  className?: string;
  title: string;
}) {
  const Comp = map[kind];
  return (
    <svg
      viewBox="0 0 400 260"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label={`Illustration for ${title}`}
    >
      <Comp />
    </svg>
  );
}
