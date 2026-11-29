"use client";

import "@xyflow/react/dist/style.css";
import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  Handle,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
  type EdgeProps,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import {
  AppWindow,
  Award,
  BarChart3,
  Box,
  Check,
  ChevronDown,
  Cloud,
  Component,
  Cpu,
  Database,
  FileText,
  Filter,
  Inbox,
  Layers,
  LayoutDashboard,
  Mail,
  Maximize2,
  Minimize2,
  Minus,
  Palette,
  Play,
  Plus,
  RotateCcw,
  Route,
  Scan,
  Server,
  ShieldCheck,
  User,
  Users,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { Tooltip as TooltipPrimitive } from "radix-ui";
import { createContext, memo, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { SimulatedMetrics, type MetricPoint } from "@/components/charts/simulated-metrics";
import { scenarios } from "@/content/architecture/scenarios";
import type {
  ArchIcon,
  ArchKind,
  ArchNode,
  NodeStatus,
  PacketTone,
  Scenario,
} from "@/content/architecture/types";
import { useMediaQuery, useMounted } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Visual vocabulary                                                         */
/* -------------------------------------------------------------------------- */

const iconMap: Record<ArchIcon, React.ElementType> = {
  user: User,
  users: Users,
  browser: AppWindow,
  component: Component,
  route: Route,
  filter: Filter,
  cpu: Cpu,
  database: Database,
  cloud: Cloud,
  server: Server,
  layers: Layers,
  palette: Palette,
  box: Box,
  layout: LayoutDashboard,
  chart: BarChart3,
  file: FileText,
  award: Award,
  shield: ShieldCheck,
  mail: Mail,
  inbox: Inbox,
  zap: Zap,
  check: Check,
};

const kindStyle: Record<ArchKind, { label: string; color: string; chip: string }> = {
  actor: { label: "Actor", color: "var(--muted)", chip: "bg-card-2 text-fg" },
  client: {
    label: "Client",
    color: "var(--primary)",
    chip: "bg-primary/12 text-accent-text",
  },
  server: {
    label: "Server",
    color: "var(--secondary)",
    chip: "bg-secondary/12 text-secondary-text",
  },
  security: {
    label: "Guard",
    color: "var(--warning)",
    chip: "bg-warning/12 text-warning",
  },
  data: {
    label: "Data",
    color: "var(--success)",
    chip: "bg-success/12 text-success-text",
  },
  external: {
    label: "External",
    color: "#ec4899",
    chip: "bg-pink-500/10 text-pink-600 dark:text-pink-300",
  },
};

const statusRing: Record<NodeStatus, string> = {
  idle: "border-border-strong",
  active: "border-primary shadow-[0_0_0_4px_rgb(99_102_241/0.18)]",
  ok: "border-success shadow-[0_0_0_4px_rgb(16_185_129/0.16)]",
  warn: "border-warning shadow-[0_0_0_4px_rgb(245_158_11/0.16)]",
  error: "border-danger shadow-[0_0_0_4px_rgb(239_68_68/0.18)]",
};

const statusLabel: Record<NodeStatus, string> = {
  idle: "",
  active: "working",
  ok: "ok",
  warn: "degraded",
  error: "failed",
};

const toneColor: Record<PacketTone, string> = {
  request: "var(--primary)",
  response: "var(--secondary)",
  error: "var(--danger)",
  success: "var(--success)",
};

/* -------------------------------------------------------------------------- */
/*  Custom node + edge                                                        */
/* -------------------------------------------------------------------------- */

type ArchNodeData = Omit<ArchNode, never> & {
  status: NodeStatus;
  selected: boolean;
};
type ArchFlowNode = Node<ArchNodeData, "arch">;

type Packet = { key: string; reverse: boolean; tone: PacketTone };
type ArchEdgeData = {
  packets: Packet[];
  active: boolean;
  tone: PacketTone;
  reduced: boolean;
  index: number;
};
type ArchFlowEdge = Edge<ArchEdgeData, "packet">;

/** Inner spacing so nodes (and their status badges) never touch the canvas edges or the zoom controls. */
const FIT_PADDING = { top: "56px", right: "48px", bottom: "84px", left: "48px" } as const;

/**
 * Where node tooltips render (the playground root, so they also work in full screen)
 * and the element they must stay inside (the canvas).
 */
const TooltipBounds = createContext<{ container: HTMLElement | null; boundary: HTMLElement | null }>({
  container: null,
  boundary: null,
});

const sidePos = {
  l: Position.Left,
  r: Position.Right,
  t: Position.Top,
  b: Position.Bottom,
} as const;

const ArchNodeView = memo(function ArchNodeView({ data }: NodeProps<ArchFlowNode>) {
  const Icon = iconMap[data.icon];
  const k = kindStyle[data.kind];
  const bounds = useContext(TooltipBounds);
  return (
    <TooltipPrimitive.Root>
      <TooltipPrimitive.Trigger asChild>
        <div
          className={cn(
            "group relative w-[176px] rounded-xl border bg-card px-3 py-2.5 transition-[border-color,box-shadow] duration-300",
            statusRing[data.status],
            data.selected && data.status === "idle" && "border-primary/70",
          )}
        >
          {(["l", "r", "t", "b"] as const).map((side) => (
            <span key={side}>
              <Handle
                id={`s-${side}`}
                type="source"
                position={sidePos[side]}
                className="!size-1.5 !border-0 !bg-transparent"
              />
              <Handle
                id={`t-${side}`}
                type="target"
                position={sidePos[side]}
                className="!size-1.5 !border-0 !bg-transparent"
              />
            </span>
          ))}
          <div className="flex items-center gap-2.5">
            <span
              className="grid size-8 shrink-0 place-items-center rounded-lg border border-border"
              style={{
                color: k.color,
                background: `color-mix(in oklab, ${k.color} 10%, transparent)`,
              }}
            >
              <Icon className="size-4" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[0.8rem] font-semibold text-fg">{data.label}</span>
              <span className="block truncate font-mono text-[0.62rem] text-subtle">{data.sub}</span>
            </span>
          </div>
          {data.status !== "idle" && (
            <span
              className={cn(
                "absolute -top-2.5 right-2 rounded-full px-1.5 py-px font-mono text-[0.58rem] tracking-wide text-white uppercase",
                data.status === "active" && "bg-primary",
                data.status === "ok" && "bg-success",
                data.status === "warn" && "bg-warning text-black",
                data.status === "error" && "bg-danger",
              )}
            >
              {statusLabel[data.status]}
            </span>
          )}
        </div>
      </TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal container={bounds.container ?? undefined}>
        <TooltipPrimitive.Content
          side="top"
          sideOffset={10}
          collisionBoundary={bounds.boundary ?? undefined}
          collisionPadding={10}
          className="z-[100] w-56 rounded-lg border border-border-strong bg-bg-elevated px-2.5 py-2 text-[0.7rem] leading-relaxed text-muted shadow-float data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0"
        >
          <span className="mb-0.5 block font-semibold text-fg">{data.label}</span>
          {data.description}
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  );
});

/** One-shot packet that travels along an edge path (rAF-driven, so it never sticks at the origin). */
function PacketDot({ path, reverse, tone }: { path: string; reverse: boolean; tone: PacketTone }) {
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const p = pathRef.current;
    const g = dotRef.current;
    if (!p || !g) return;
    const len = p.getTotalLength();
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / 750);
      const eased = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const pt = p.getPointAtLength((reverse ? 1 - eased : eased) * len);
      g.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
      g.style.opacity = k >= 1 ? "0" : "1";
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [path, reverse]);

  return (
    <>
      <path ref={pathRef} d={path} fill="none" stroke="none" />
      <g ref={dotRef} style={{ opacity: 0 }}>
        <circle r="9" fill={toneColor[tone]} opacity="0.2" />
        <circle r="4.5" fill={toneColor[tone]} />
      </g>
    </>
  );
}

function PacketEdge(props: EdgeProps<ArchFlowEdge>) {
  const { id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data, label } = props;
  const [path, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
  });
  const active = Boolean(data?.active);
  const color = active ? toneColor[data?.tone ?? "request"] : "var(--border-strong)";
  return (
    <>
      <BaseEdge
        id={id}
        path={path}
        style={{
          stroke: color,
          strokeWidth: active ? 2 : 1.5,
          strokeDasharray: active ? "6 6" : undefined,
          animation: active && !data?.reduced ? "dash 0.8s linear infinite" : undefined,
          transition: "stroke 300ms",
        }}
      />
      {!data?.reduced && (
        <circle r="2" fill="var(--subtle)" opacity="0.55">
          <animateMotion
            dur={`${3.2 + ((data?.index ?? 0) % 4) * 0.5}s`}
            repeatCount="indefinite"
            path={path}
          />
        </circle>
      )}
      {!data?.reduced &&
        data?.packets.map((p) => <PacketDot key={p.key} path={path} reverse={p.reverse} tone={p.tone} />)}
      {label && (
        <EdgeLabelRenderer>
          <div
            className="nodrag nopan pointer-events-none absolute rounded-md border border-border bg-bg-elevated px-1.5 py-px font-mono text-[0.6rem] text-subtle"
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
            }}
          >
            {label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

const nodeTypes = { arch: ArchNodeView };
const edgeTypes = { packet: PacketEdge };

/* -------------------------------------------------------------------------- */
/*  Simulation engine (deterministic, timer-based)                            */
/* -------------------------------------------------------------------------- */

type LogEntry = {
  t: number;
  text: string;
  level: "info" | "success" | "warn" | "error";
};

function useSimulation(scenario: Scenario) {
  const [status, setStatus] = useState<Record<string, NodeStatus>>({});
  const [packets, setPackets] = useState<Record<string, Packet[]>>({});
  const [activeEdges, setActiveEdges] = useState<Record<string, PacketTone>>({});
  const [log, setLog] = useState<LogEntry[]>([]);
  const [metrics, setMetrics] = useState<MetricPoint[]>([]);
  const [running, setRunning] = useState<string | null>(null);
  const timers = useRef<number[]>([]);

  const clear = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  const reset = useCallback(() => {
    clear();
    setStatus({});
    setPackets({});
    setActiveEdges({});
    setLog([]);
    setMetrics([]);
    setRunning(null);
  }, [clear]);

  useEffect(() => reset, [scenario.id, reset]);

  const play = useCallback(
    (simId: string) => {
      const sim = scenario.simulations.find((s) => s.id === simId);
      if (!sim) return;
      reset();
      setRunning(simId);
      sim.steps.forEach((step, i) => {
        timers.current.push(
          window.setTimeout(() => {
            if (step.status) setStatus((s) => ({ ...s, ...step.status }));
            setLog((l) => [...l, { t: step.t, text: step.log, level: step.level ?? "info" }]);
            if (step.latency !== undefined) {
              const lat = step.latency;
              setMetrics((m) => [...m, { step: `t+${(step.t / 1000).toFixed(1)}s`, latency: lat }]);
            }
            step.packets?.forEach((p, j) => {
              const [a, b] = p.edge.split(">");
              const edgeId = `${a}->${b}`;
              const tone: PacketTone = p.tone ?? (p.reverse ? "response" : "request");
              const key = `${simId}-${i}-${j}-${Date.now()}`;
              setPackets((all) => ({
                ...all,
                [edgeId]: [...(all[edgeId] ?? []), { key, reverse: Boolean(p.reverse), tone }],
              }));
              setActiveEdges((ae) => ({ ...ae, [edgeId]: tone }));
              timers.current.push(
                window.setTimeout(() => {
                  setPackets((all) => ({
                    ...all,
                    [edgeId]: (all[edgeId] ?? []).filter((x) => x.key !== key),
                  }));
                }, 900),
                window.setTimeout(() => {
                  setActiveEdges((ae) => {
                    const next = { ...ae };
                    delete next[edgeId];
                    return next;
                  });
                }, 1400),
              );
            });
            if (i === sim.steps.length - 1) setRunning(null);
          }, step.t),
        );
      });
    },
    [scenario, reset],
  );

  useEffect(() => clear, [clear]);

  return { status, packets, activeEdges, log, metrics, running, play, reset };
}

/* -------------------------------------------------------------------------- */
/*  Canvas                                                                    */
/* -------------------------------------------------------------------------- */

function FlowCanvas({
  scenario,
  sim,
  selected,
  onSelect,
  reduced,
  touch,
}: {
  scenario: Scenario;
  sim: ReturnType<typeof useSimulation>;
  selected: string | null;
  onSelect: (id: string) => void;
  reduced: boolean;
  touch: boolean;
}) {
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();
  const flow = useReactFlow();

  const nodes: ArchFlowNode[] = useMemo(
    () =>
      scenario.nodes.map((n) => ({
        id: n.id,
        type: "arch",
        position: { x: n.x, y: n.y },
        data: {
          ...n,
          status: sim.status[n.id] ?? "idle",
          selected: selected === n.id,
        },
        ariaLabel: `${n.label}: ${n.description}`,
      })),
    [scenario, sim.status, selected],
  );

  const edges: ArchFlowEdge[] = useMemo(
    () =>
      scenario.edges.map((e, index) => {
        const id = `${e.source}->${e.target}`;
        return {
          id,
          source: e.source,
          target: e.target,
          sourceHandle: `s-${e.from ?? "r"}`,
          targetHandle: `t-${e.to ?? "l"}`,
          type: "packet",
          label: e.label,
          data: {
            packets: sim.packets[id] ?? [],
            active: id in sim.activeEdges,
            tone: sim.activeEdges[id] ?? "request",
            reduced,
            index,
          },
        };
      }),
    [scenario, sim.packets, sim.activeEdges, reduced],
  );

  useEffect(() => {
    const id = window.setTimeout(
      () => flow.fitView({ padding: FIT_PADDING, duration: reduced ? 0 : 500 }),
      50,
    );
    return () => window.clearTimeout(id);
  }, [scenario.id, flow, reduced]);

  // Re-fit whenever the canvas changes size (layout settling, rotation, full screen).
  const wrapRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let t = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(t);
      t = window.setTimeout(() => flow.fitView({ padding: FIT_PADDING, duration: 0 }), 80);
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      window.clearTimeout(t);
    };
  }, [flow]);

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        forceColorMode={mounted ? (resolvedTheme === "light" ? "light" : "dark") : "dark"}
        fitView
        fitViewOptions={{ padding: FIT_PADDING }}
        minZoom={0.35}
        maxZoom={1.75}
        nodesDraggable={!touch}
        nodesConnectable={false}
        elementsSelectable
        panOnDrag={!touch}
        zoomOnScroll={false}
        panOnScroll={false}
        zoomOnPinch
        preventScrolling={false}
        zoomOnDoubleClick={false}
        onNodeClick={(_, n) => onSelect(n.id)}
        proOptions={{ hideAttribution: false }}
      />
    </div>
  );
}

function ZoomControls({
  fullscreen,
  onFullscreen,
  onReset,
}: {
  fullscreen: boolean;
  onFullscreen: () => void;
  onReset: () => void;
}) {
  const flow = useReactFlow();
  const btn =
    "grid size-8 place-items-center rounded-lg text-muted transition-colors hover:bg-card-2 hover:text-fg focus-visible:outline-2 focus-visible:outline-ring";
  return (
    <div className="absolute bottom-3 left-3 z-10 flex items-center gap-0.5 rounded-xl p-1 shadow-float glass">
      <button
        type="button"
        className={btn}
        onClick={() => flow.zoomIn({ duration: 200 })}
        aria-label="Zoom in"
      >
        <Plus className="size-4" />
      </button>
      <button
        type="button"
        className={btn}
        onClick={() => flow.zoomOut({ duration: 200 })}
        aria-label="Zoom out"
      >
        <Minus className="size-4" />
      </button>
      <button
        type="button"
        className={btn}
        onClick={() => flow.fitView({ padding: FIT_PADDING, duration: 300 })}
        aria-label="Fit diagram to view"
      >
        <Scan className="size-4" />
      </button>
      <span aria-hidden className="mx-0.5 h-5 w-px bg-border" />
      <button type="button" className={btn} onClick={onReset} aria-label="Reset simulation">
        <RotateCcw className="size-4" />
      </button>
      <button
        type="button"
        className={btn}
        onClick={onFullscreen}
        aria-label={fullscreen ? "Exit full screen" : "Full screen"}
      >
        {fullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Playground                                                                */
/* -------------------------------------------------------------------------- */

function PlaygroundInner() {
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const scenario = scenarios.find((s) => s.id === scenarioId) ?? scenarios[0];
  const sim = useSimulation(scenario);
  const [selected, setSelected] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [rootEl, setRootEl] = useState<HTMLDivElement | null>(null);
  const [canvasEl, setCanvasEl] = useState<HTMLDivElement | null>(null);
  const logRef = useRef<HTMLOListElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)", false);
  const touch = useMediaQuery("(pointer: coarse)", false);
  const node = scenario.nodes.find((n) => n.id === selected) ?? null;

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === containerRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [sim.log]);

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await el.requestFullscreen();
    } catch {
      /* Fullscreen not available (e.g. iOS Safari) — ignore. */
    }
  };

  const finalLevel = sim.log.at(-1)?.level;

  return (
    <TooltipBounds.Provider value={{ container: rootEl, boundary: canvasEl }}>
      <div
        ref={(el) => {
          containerRef.current = el;
          setRootEl(el);
        }}
        className={cn(
          "arch-flow overflow-hidden rounded-3xl border border-border-strong bg-bg-elevated shadow-card",
          fullscreen && "flex h-screen flex-col overflow-auto rounded-none",
        )}
      >
        {/* Simulation notice */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-warning/[0.06] px-4 py-2.5 sm:px-5">
          <p className="flex items-center gap-2 font-mono text-[0.68rem] text-muted">
            <span className="size-1.5 rounded-full bg-warning" aria-hidden />
            Educational simulation · deterministic · synthetic data · no real systems are connected
          </p>
          <Badge
            tone={
              scenario.tag === "This site" ? "success" : scenario.tag === "Conceptual" ? "warning" : "primary"
            }
          >
            {scenario.tag}
          </Badge>
        </div>

        {/* Scenario tabs */}
        <div
          role="tablist"
          aria-label="Architecture scenarios"
          className="flex [scrollbar-width:none] gap-1 overflow-x-auto border-b border-border px-3 py-2"
        >
          {scenarios.map((s, i) => {
            const active = s.id === scenarioId;
            return (
              <button
                key={s.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setScenarioId(s.id);
                  setSelected(null);
                }}
                className={cn(
                  "relative shrink-0 rounded-lg px-3 py-2 text-[0.8rem] transition-colors",
                  active ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="arch-tab"
                    className="absolute inset-0 rounded-lg bg-card-2 ring-1 ring-border-strong"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative flex items-center gap-2">
                  <span className="font-mono text-[0.65rem] text-subtle">0{i + 1}</span>
                  {s.short}
                </span>
              </button>
            );
          })}
        </div>

        <div className={cn("grid lg:grid-cols-[minmax(0,1fr)_340px]", fullscreen && "flex-1")}>
          <div className={cn("flex min-w-0 flex-col lg:border-r lg:border-border", fullscreen && "min-h-0")}>
            {/* Canvas */}
            <div
              ref={setCanvasEl}
              className={cn(
                "relative h-[440px] border-b border-border bg-dots sm:h-[520px] lg:h-[560px]",
                fullscreen && "h-auto min-h-[60vh] flex-1 lg:h-auto",
              )}
            >
              <FlowCanvas
                scenario={scenario}
                sim={sim}
                selected={selected}
                onSelect={setSelected}
                reduced={reduced}
                touch={touch}
              />
              <ZoomControls fullscreen={fullscreen} onFullscreen={toggleFullscreen} onReset={sim.reset} />
              <div className="absolute top-3 right-3 z-10 hidden max-w-[220px] rounded-xl p-3 glass sm:block">
                <p className="font-mono text-[0.6rem] tracking-[0.14em] text-subtle uppercase">Legend</p>
                <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5">
                  {(Object.keys(kindStyle) as ArchKind[]).map((k) => (
                    <li key={k} className="flex items-center gap-1.5 text-[0.68rem] text-muted">
                      <span className="size-2 rounded-full" style={{ background: kindStyle[k].color }} />
                      {kindStyle[k].label}
                    </li>
                  ))}
                  <li className="col-span-2 mt-1 flex items-center gap-3 text-[0.68rem] text-muted">
                    <span className="flex items-center gap-1">
                      <span className="size-2 rounded-full" style={{ background: toneColor.request }} />{" "}
                      request
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="size-2 rounded-full" style={{ background: toneColor.response }} />{" "}
                      response
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="size-2 rounded-full" style={{ background: toneColor.error }} /> error
                    </span>
                  </li>
                </ul>
              </div>
              {touch && (
                <p className="absolute top-3 right-3 rounded-md bg-bg-elevated/80 px-2 py-1 font-mono text-[0.6rem] text-subtle sm:hidden">
                  Tap a node for details
                </p>
              )}
            </div>

            <div className="grid gap-5 border-b border-border p-5 sm:grid-cols-2 lg:border-b-0">
              <div className="min-w-0">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[0.62rem] tracking-[0.14em] text-subtle uppercase">
                    Event log
                  </p>
                  {finalLevel && !sim.running && (
                    <Badge
                      tone={
                        finalLevel === "success" ? "success" : finalLevel === "info" ? "neutral" : "warning"
                      }
                    >
                      {finalLevel === "success" ? "resolved" : "ended"}
                    </Badge>
                  )}
                </div>
                <ol
                  ref={logRef}
                  className="mt-2 h-32 space-y-1.5 overflow-y-auto overscroll-contain rounded-lg bg-[#0b0f19] p-3 font-mono text-[0.68rem] leading-relaxed"
                  data-lenis-prevent
                  aria-live="polite"
                >
                  {sim.log.length === 0 && <li className="text-slate-400">Choose a simulation to start…</li>}
                  {sim.log.map((l, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="shrink-0 text-slate-500">{`t+${(l.t / 1000).toFixed(1)}s`}</span>
                      <span
                        className={cn(
                          l.level === "info" && "text-slate-300",
                          l.level === "success" && "text-emerald-300",
                          l.level === "warn" && "text-amber-300",
                          l.level === "error" && "text-rose-300",
                        )}
                      >
                        {l.text}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="min-w-0">
                <SimulatedMetrics data={sim.metrics} />
              </div>
            </div>
          </div>

          {/* Side panel */}
          <aside className="flex min-w-0 flex-col" aria-label="Scenario details">
            <div className="border-b border-border p-5">
              <h3 className="font-display text-lg font-semibold tracking-tight">{scenario.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{scenario.description}</p>
              <p className="mt-4 font-mono text-[0.62rem] tracking-[0.14em] text-subtle uppercase">
                Run a simulation
              </p>
              <div className="mt-2 grid gap-1.5">
                {scenario.simulations.map((s) => {
                  const isRunning = sim.running === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => sim.play(s.id)}
                      className={cn(
                        "group flex items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors",
                        isRunning
                          ? "border-primary/40 bg-primary/[0.07]"
                          : "border-border hover:border-border-strong hover:bg-card-2",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full",
                          isRunning ? "bg-primary text-white" : "bg-card-2 text-accent-text",
                        )}
                      >
                        <Play className="size-3" aria-hidden />
                      </span>
                      <span>
                        <span className="block text-[0.82rem] font-medium text-fg">{s.label}</span>
                        <span className="mt-0.5 block text-[0.72rem] leading-snug text-muted">
                          {s.description}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-5">
              <AnimatePresence mode="wait" initial={false}>
                {node ? (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-fg">{node.label}</p>
                      <span
                        className={cn(
                          "rounded-md px-1.5 py-0.5 font-mono text-[0.6rem]",
                          kindStyle[node.kind].chip,
                        )}
                      >
                        {kindStyle[node.kind].label}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">{node.description}</p>
                    {node.details.length > 0 && (
                      <>
                        <button
                          type="button"
                          onClick={() => setDetailsOpen((o) => !o)}
                          aria-expanded={detailsOpen}
                          className="mt-3 flex items-center gap-1 text-[0.75rem] font-medium text-accent-text"
                        >
                          Technical notes
                          <ChevronDown
                            className={cn("size-3.5 transition-transform", detailsOpen && "rotate-180")}
                            aria-hidden
                          />
                        </button>
                        {detailsOpen && (
                          <ul className="mt-2 space-y-1.5">
                            {node.details.map((d) => (
                              <li key={d} className="flex gap-2 text-[0.75rem] leading-relaxed text-muted">
                                <span
                                  className="mt-1.5 size-1 shrink-0 rounded-full bg-accent-text"
                                  aria-hidden
                                />
                                {d}
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    )}
                  </motion.div>
                ) : (
                  <motion.p
                    key="hint"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-[0.8rem] text-muted"
                  >
                    Select any node in the diagram to see what it does and the engineering notes behind it.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </aside>
        </div>
      </div>
    </TooltipBounds.Provider>
  );
}

export default function ArchitecturePlayground() {
  return (
    <ReactFlowProvider>
      <PlaygroundInner />
    </ReactFlowProvider>
  );
}
