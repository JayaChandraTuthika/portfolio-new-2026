export type ArchKind = "actor" | "client" | "server" | "security" | "data" | "external";
export type ArchIcon =
  | "user"
  | "users"
  | "browser"
  | "component"
  | "route"
  | "filter"
  | "cpu"
  | "database"
  | "cloud"
  | "server"
  | "layers"
  | "palette"
  | "box"
  | "layout"
  | "chart"
  | "file"
  | "award"
  | "shield"
  | "mail"
  | "inbox"
  | "zap"
  | "check";

export type NodeStatus = "idle" | "active" | "ok" | "warn" | "error";
export type PacketTone = "request" | "response" | "error" | "success";

export interface ArchNode {
  id: string;
  label: string;
  sub: string;
  kind: ArchKind;
  icon: ArchIcon;
  x: number;
  y: number;
  description: string;
  details: string[];
}

export type Side = "t" | "b" | "l" | "r";

export interface ArchEdge {
  source: string;
  target: string;
  label?: string;
  /** Which side of the source / target node the edge attaches to (default right → left). */
  from?: Side;
  to?: Side;
}

export interface SimStep {
  /** Milliseconds from the start of the simulation. */
  t: number;
  log: string;
  level?: "info" | "success" | "warn" | "error";
  status?: Record<string, NodeStatus>;
  /** "a>b" sends a packet along edge a→b; "b<a" sends it back (response). */
  packets?: Array<{ edge: string; reverse?: boolean; tone?: PacketTone }>;
  /** Synthetic latency (ms) recorded for the chart. */
  latency?: number;
}

export interface Simulation {
  id: string;
  label: string;
  description: string;
  steps: SimStep[];
}

export interface Scenario {
  id: string;
  title: string;
  short: string;
  tag: "Educational" | "Conceptual" | "This site";
  description: string;
  nodes: ArchNode[];
  edges: ArchEdge[];
  simulations: Simulation[];
}
