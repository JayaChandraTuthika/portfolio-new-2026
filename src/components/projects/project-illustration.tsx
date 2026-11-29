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

function Horizon() {
  // Entity graph, findings list and a risk gauge — an abstract investigation view.
  const graph: Array<[number, number]> = [
    [150, 140],
    [110, 105],
    [200, 102],
    [96, 168],
    [196, 178],
    [150, 200],
  ];
  const links: Array<[number, number]> = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [0, 5],
    [1, 3],
    [2, 4],
  ];
  return (
    <Window title="horizon · investigation">
      <rect x="40" y="58" width="220" height="18" rx="9" fill="var(--bg)" stroke="var(--border)" />
      <circle cx="53" cy="67" r="3.5" fill="none" stroke="var(--subtle)" strokeWidth="1.5" />
      <rect x="64" y="62" width="62" height="10" rx="5" fill="var(--primary)" opacity="0.85" />
      <rect x="40" y="86" width="220" height="136" rx="10" fill="var(--bg)" stroke="var(--border)" />
      <g
        className="transition-transform duration-700 group-hover:scale-[1.04]"
        style={{ transformOrigin: "150px 150px" }}
      >
        {[38, 62].map((r) => (
          <circle
            key={r}
            cx="150"
            cy="150"
            r={r}
            fill="none"
            stroke="var(--border-strong)"
            strokeDasharray="3 5"
          />
        ))}
        {links.map(([a, b], i) => (
          <line
            key={i}
            x1={graph[a][0]}
            y1={graph[a][1]}
            x2={graph[b][0]}
            y2={graph[b][1]}
            stroke="var(--secondary)"
            strokeOpacity="0.5"
          />
        ))}
        {graph.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i === 0 ? 9 : 5.5}
            fill={
              i === 0
                ? "var(--primary)"
                : i === 2
                  ? "var(--danger)"
                  : i === 4
                    ? "var(--warning)"
                    : "var(--secondary)"
            }
          />
        ))}
      </g>
      <g className="transition-transform duration-700 group-hover:-translate-y-1">
        <rect x="272" y="58" width="90" height="74" rx="10" fill="var(--bg)" stroke="var(--border)" />
        <path
          d="M290 112a27 27 0 0 1 54 0"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M290 112a27 27 0 0 1 44 -21"
          fill="none"
          stroke="var(--warning)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <rect x="300" y="118" width="34" height="6" rx="3" fill="var(--fg)" opacity="0.7" />
      </g>
      <rect x="272" y="140" width="90" height="82" rx="10" fill="var(--bg)" stroke="var(--border)" />
      {["var(--danger)", "var(--warning)", "var(--success)", "var(--warning)"].map((c, i) => (
        <g key={i}>
          <circle cx="284" cy={156 + i * 17} r="3.5" fill={c} />
          <rect
            x="294"
            y={153 + i * 17}
            width={i % 2 ? 40 : 54}
            height="6"
            rx="3"
            fill="var(--border-strong)"
          />
        </g>
      ))}
    </Window>
  );
}

function AuthMs() {
  // Several applications converge on one central auth service in front of a database.
  const apps: Array<[number, number, string]> = [
    [44, 56, "app"],
    [44, 112, "admin"],
    [44, 168, "app"],
  ];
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
      {apps.map(([x, y], i) => (
        <g key={i}>
          <line
            x1={x + 84}
            y1={y + 18}
            x2="170"
            y2="130"
            stroke="var(--primary)"
            strokeOpacity="0.6"
            strokeDasharray="4 6"
            className="animate-dash"
          />
          <rect x={x} y={y} width="84" height="36" rx="8" fill="var(--card)" stroke="var(--border-strong)" />
          <rect
            x={x + 10}
            y={y + 10}
            width="16"
            height="16"
            rx="4"
            fill="var(--primary)"
            opacity={0.5 + i * 0.2}
          />
          <rect x={x + 32} y={y + 12} width="40" height="5" rx="2.5" fill="var(--fg)" opacity="0.7" />
          <rect x={x + 32} y={y + 21} width="28" height="4" rx="2" fill="var(--border-strong)" />
        </g>
      ))}
      <g
        className="transition-transform duration-700 group-hover:scale-105"
        style={{ transformOrigin: "205px 130px" }}
      >
        <rect
          x="170"
          y="92"
          width="72"
          height="76"
          rx="14"
          fill="var(--card)"
          stroke="var(--secondary)"
          strokeWidth="1.5"
        />
        <path
          d="M206 106 190 113v12c0 10 7 18 16 21 9-3 16-11 16-21v-12z"
          fill="var(--secondary)"
          opacity="0.9"
        />
        <path
          d="m199 125 5 5 9-10"
          fill="none"
          stroke="var(--card)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="186" y="152" width="40" height="6" rx="3" fill="var(--fg)" opacity="0.7" />
      </g>
      <line
        x1="242"
        y1="130"
        x2="290"
        y2="130"
        stroke="var(--success)"
        strokeOpacity="0.7"
        strokeDasharray="4 6"
        className="animate-dash"
      />
      <g>
        {[0, 14, 28].map((o) => (
          <g key={o}>
            <path d={`M290 ${112 + o} v9 a28 9 0 0 0 56 0 v-9`} fill="var(--success)" fillOpacity="0.35" />
            <ellipse cx="318" cy={112 + o} rx="28" ry="9" fill="var(--success)" fillOpacity="0.85" />
          </g>
        ))}
      </g>
      <g fontFamily="var(--font-mono)" fontSize="9" fill="var(--subtle)">
        <text x="182" y="186">
          auth layer
        </text>
        <text x="296" y="172">
          users · roles
        </text>
      </g>
    </g>
  );
}

function Football() {
  // A generic matchday site: pitch hero, fixtures, a ticket and live audio. No club branding.
  return (
    <Window title="club · matchday">
      <rect
        x="40"
        y="58"
        width="190"
        height="104"
        rx="10"
        fill="var(--success)"
        fillOpacity="0.16"
        stroke="var(--success)"
        strokeOpacity="0.45"
      />
      <g stroke="var(--success)" strokeOpacity="0.7" fill="none" strokeWidth="1.4">
        <rect x="52" y="68" width="166" height="84" rx="2" />
        <line x1="135" y1="68" x2="135" y2="152" />
        <circle cx="135" cy="110" r="15" />
        <rect x="52" y="92" width="20" height="36" />
        <rect x="198" y="92" width="20" height="36" />
      </g>
      <circle
        cx="135"
        cy="110"
        r="3.5"
        fill="var(--fg)"
        className="transition-transform duration-700 group-hover:translate-x-6"
      />
      <rect x="40" y="172" width="190" height="50" rx="10" fill="var(--bg)" stroke="var(--border)" />
      <rect x="52" y="182" width="34" height="14" rx="7" fill="var(--danger)" />
      <circle cx="60" cy="189" r="2.5" fill="var(--card)" />
      <g className="origin-[150px_197px]">
        {[...Array(18)].map((_, i) => {
          const h = 6 + ((i * 7) % 17);
          return (
            <rect
              key={i}
              x={96 + i * 7}
              y={197 - h / 2}
              width="3.5"
              height={h}
              rx="1.5"
              fill="var(--primary)"
              opacity={0.45 + (i % 3) * 0.2}
            />
          );
        })}
      </g>
      <rect x="52" y="204" width="70" height="5" rx="2.5" fill="var(--border-strong)" />
      {[0, 1, 2].map((i) => (
        <g
          key={i}
          className="transition-transform duration-700 group-hover:-translate-y-0.5"
          style={{ transitionDelay: `${i * 70}ms` }}
        >
          <rect
            x="242"
            y={58 + i * 34}
            width="118"
            height="28"
            rx="8"
            fill="var(--bg)"
            stroke="var(--border)"
          />
          <circle cx="258" cy={72 + i * 34} r="7" fill="var(--primary)" opacity="0.8" />
          <rect x="290" y={69 + i * 34} width="16" height="6" rx="3" fill="var(--fg)" opacity="0.6" />
          <circle cx="344" cy={72 + i * 34} r="7" fill="var(--secondary)" opacity="0.8" />
        </g>
      ))}
      <g
        className="transition-transform duration-700 group-hover:rotate-[-3deg]"
        style={{ transformOrigin: "300px 200px" }}
      >
        <path
          d="M242 164h118v20a8 8 0 0 0 0 16v22H242v-22a8 8 0 0 0 0-16z"
          fill="var(--warning)"
          fillOpacity="0.9"
        />
        <line x1="322" y1="168" x2="322" y2="218" stroke="var(--card)" strokeDasharray="3 3" />
        <rect x="254" y="178" width="52" height="7" rx="3.5" fill="var(--card)" opacity="0.85" />
        <rect x="254" y="192" width="36" height="5" rx="2.5" fill="var(--card)" opacity="0.6" />
      </g>
    </Window>
  );
}

function Media() {
  // A unified media hub: video player, podcast tiles and live radio.
  return (
    <Window title="media · watch · listen · read">
      <defs>
        <linearGradient id="media-hero" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--warning)" stopOpacity="0.85" />
          <stop offset="1" stopColor="var(--primary)" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <g
        className="transition-transform duration-700 group-hover:scale-[1.02]"
        style={{ transformOrigin: "140px 120px" }}
      >
        <rect x="40" y="58" width="200" height="112" rx="10" fill="url(#media-hero)" />
        <circle cx="140" cy="110" r="18" fill="var(--card)" opacity="0.92" />
        <path d="M134 100v20l16-10z" fill="var(--primary)" />
        <rect x="52" y="156" width="176" height="4" rx="2" fill="var(--card)" opacity="0.4" />
        <rect x="52" y="156" width="84" height="4" rx="2" fill="var(--card)" />
      </g>
      {[0, 1, 2].map((i) => (
        <g
          key={i}
          className="transition-transform duration-700 group-hover:-translate-y-1"
          style={{ transitionDelay: `${i * 60}ms` }}
        >
          <rect
            x={40 + i * 70}
            y="180"
            width="60"
            height="42"
            rx="8"
            fill="var(--bg)"
            stroke="var(--border)"
          />
          <circle
            cx={56 + i * 70}
            cy="196"
            r="7"
            fill={["var(--secondary)", "var(--success)", "var(--warning)"][i]}
            opacity="0.85"
          />
          <rect x={48 + i * 70} y="208" width="40" height="5" rx="2.5" fill="var(--border-strong)" />
        </g>
      ))}
      <rect x="254" y="58" width="106" height="78" rx="10" fill="var(--bg)" stroke="var(--border)" />
      <rect x="266" y="68" width="34" height="13" rx="6.5" fill="var(--danger)" />
      <circle cx="274" cy="74.5" r="2.3" fill="var(--card)" />
      {[...Array(12)].map((_, i) => {
        const h = 6 + ((i * 11) % 26);
        return (
          <rect
            key={i}
            x={268 + i * 7}
            y={112 - h / 2}
            width="3.5"
            height={h}
            rx="1.5"
            fill="var(--secondary)"
            opacity={0.5 + (i % 3) * 0.2}
          />
        );
      })}
      <rect x="254" y="146" width="106" height="76" rx="10" fill="var(--bg)" stroke="var(--border)" />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x="266"
          y={158 + i * 14}
          width={i === 0 ? 70 : 82 - i * 8}
          height="6"
          rx="3"
          fill={i === 0 ? "var(--fg)" : "var(--border-strong)"}
          opacity={i === 0 ? 0.7 : 1}
        />
      ))}
    </Window>
  );
}

const map = {
  kido: Kido,
  gyde: Gyde,
  movify: Movify,
  portfolio: Portfolio,
  horizon: Horizon,
  authms: AuthMs,
  football: Football,
  media: Media,
} as const;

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
