"use client";

import { RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * "The Stack" — an interactive 3D model of a full-stack app.
 * Three glass layers (UI → API → Data) with request packets travelling down
 * and response packets travelling back up. Pointer movement tilts the scene;
 * there are no orbit controls, so page scrolling is never captured.
 */

export type ScenePalette = {
  slab: string;
  slabEdge: string;
  grid: string;
  ui: string;
  uiAlt: string;
  api: string;
  data: string;
  request: string;
  response: string;
  line: string;
  label: string;
};

export const palettes: Record<"dark" | "light", ScenePalette> = {
  dark: {
    slab: "#141b29",
    slabEdge: "#6366f1",
    grid: "#334155",
    ui: "#818cf8",
    uiAlt: "#6366f1",
    api: "#22d3ee",
    data: "#10b981",
    request: "#a5b4fc",
    response: "#67e8f9",
    line: "#475569",
    label: "#94a3b8",
  },
  light: {
    slab: "#ffffff",
    slabEdge: "#4f46e5",
    grid: "#cbd5e1",
    ui: "#6366f1",
    uiAlt: "#4f46e5",
    api: "#0284c7",
    data: "#059669",
    request: "#4f46e5",
    response: "#0284c7",
    line: "#94a3b8",
    label: "#475569",
  },
};

const LAYER_Y = { ui: 1.25, api: 0, data: -1.25 } as const;

const UI_NODES: [number, number][] = [
  [-0.95, -0.55],
  [0, -0.55],
  [0.95, -0.55],
  [-0.95, 0.55],
  [0, 0.55],
  [0.95, 0.55],
];
const API_NODES: [number, number][] = [
  [-0.8, 0.1],
  [0.15, -0.55],
  [0.8, 0.55],
];
const DB_NODES: [number, number][] = [
  [-0.45, -0.3],
  [0.6, 0.4],
];

const LINKS: Array<{ from: THREE.Vector3; to: THREE.Vector3 }> = [
  [UI_NODES[0], API_NODES[0]],
  [UI_NODES[3], API_NODES[0]],
  [UI_NODES[1], API_NODES[1]],
  [UI_NODES[2], API_NODES[1]],
  [UI_NODES[4], API_NODES[2]],
  [UI_NODES[5], API_NODES[2]],
].map(([a, b]) => ({
  from: new THREE.Vector3(a[0], LAYER_Y.ui, a[1]),
  to: new THREE.Vector3(b[0], LAYER_Y.api + 0.25, b[1]),
}));

const LINKS_DB = [
  [API_NODES[0], DB_NODES[0]],
  [API_NODES[1], DB_NODES[0]],
  [API_NODES[2], DB_NODES[1]],
].map(([a, b]) => ({
  from: new THREE.Vector3(a[0], LAYER_Y.api, a[1]),
  to: new THREE.Vector3(b[0], LAYER_Y.data + 0.32, b[1]),
}));

const ALL_LINKS = [...LINKS, ...LINKS_DB];

function Slab({ y, edge, color, gridColor }: { y: number; edge: string; color: string; gridColor: string }) {
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(3.6, 0.08, 2.8)), []);
  const grid = useMemo(() => {
    const pos: number[] = [];
    for (let x = -1.2; x <= 1.21; x += 0.6) pos.push(x, 0.046, -1.4, x, 0.046, 1.4);
    for (let z = -0.7; z <= 0.71; z += 0.7) pos.push(-1.8, 0.046, z, 1.8, 0.046, z);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }, []);
  return (
    <group position={[0, y, 0]}>
      <RoundedBox args={[3.6, 0.08, 2.8]} radius={0.035} smoothness={3}>
        <meshBasicMaterial color={color} transparent opacity={0.82} depthWrite={false} />
      </RoundedBox>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={edge} transparent opacity={0.85} />
      </lineSegments>
      <lineSegments geometry={grid}>
        <lineBasicMaterial color={gridColor} transparent opacity={0.5} />
      </lineSegments>
    </group>
  );
}

function Connections({ color }: { color: string }) {
  const geometry = useMemo(() => {
    const positions: number[] = [];
    for (const { from, to } of ALL_LINKS) positions.push(from.x, from.y, from.z, to.x, to.y, to.z);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return g;
  }, []);
  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={color} transparent opacity={0.55} />
    </lineSegments>
  );
}

const PACKETS = ALL_LINKS.flatMap((link, i) => [
  { link, offset: (i * 0.37) % 1, speed: 0.32 + (i % 3) * 0.06, dir: 1 as const },
  { link, offset: (i * 0.37 + 0.5) % 1, speed: 0.28 + (i % 2) * 0.07, dir: -1 as const },
]);

function Packets({ request, response }: { request: string; response: string }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const tmp = useMemo(() => new THREE.Object3D(), []);
  const tmpV = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const a = new THREE.Color(request);
    const b = new THREE.Color(response);
    PACKETS.forEach((p, i) => mesh.setColorAt(i, p.dir === 1 ? a : b));
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [request, response]);

  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = clock.getElapsedTime();
    PACKETS.forEach((p, i) => {
      const raw = (t * p.speed + p.offset) % 1;
      const k = p.dir === 1 ? raw : 1 - raw;
      tmpV.lerpVectors(p.link.from, p.link.to, k);
      tmp.position.copy(tmpV);
      const fade = Math.sin(raw * Math.PI);
      tmp.scale.setScalar(0.4 + fade * 0.8);
      tmp.updateMatrix();
      mesh.setMatrixAt(i, tmp.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, PACKETS.length]}>
      <sphereGeometry args={[0.045, 12, 12]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

function UiNodes({ a, b }: { a: string; b: string }) {
  return (
    <group position={[0, LAYER_Y.ui + 0.04, 0]}>
      {UI_NODES.map(([x, z], i) => (
        <RoundedBox key={i} args={[0.5, 0.2, 0.4]} radius={0.05} smoothness={3} position={[x, 0.11, z]}>
          <meshStandardMaterial
            color={i % 2 ? b : a}
            emissive={i % 2 ? b : a}
            emissiveIntensity={0.25}
            roughness={0.3}
          />
        </RoundedBox>
      ))}
    </group>
  );
}

function ApiNodes({ color }: { color: string }) {
  return (
    <group position={[0, LAYER_Y.api + 0.04, 0]}>
      {API_NODES.map(([x, z], i) => (
        <mesh key={i} position={[x, 0.17, z]}>
          <cylinderGeometry args={[0.2, 0.2, 0.34, 6]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.3}
            roughness={0.25}
            flatShading
          />
        </mesh>
      ))}
    </group>
  );
}

function DbNodes({ color }: { color: string }) {
  return (
    <group position={[0, LAYER_Y.data + 0.04, 0]}>
      {DB_NODES.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          {[0, 1, 2].map((k) => (
            <mesh key={k} position={[0, 0.06 + k * 0.11, 0]}>
              <cylinderGeometry args={[0.24, 0.24, 0.085, 32]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} roughness={0.3} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

type LabelDef = { position: [number, number, number]; title: string; tech: string; color: string };

/**
 * Projects 3D anchor points to screen space every frame and moves plain DOM labels
 * (rendered outside the canvas) to match — crisp text, no extra React roots.
 */
function LabelTracker({
  labels,
  refs,
}: {
  labels: LabelDef[];
  refs: React.RefObject<(HTMLDivElement | null)[]>;
}) {
  const anchors = useRef<(THREE.Object3D | null)[]>([]);
  const v = useMemo(() => new THREE.Vector3(), []);
  const size = useThree((st) => st.size);
  useFrame(({ camera }) => {
    labels.forEach((_, i) => {
      const a = anchors.current[i];
      const el = refs.current[i];
      if (!a || !el) return;
      a.getWorldPosition(v);
      v.project(camera);
      const x = ((v.x + 1) / 2) * size.width;
      const y = ((1 - v.y) / 2) * size.height;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translateY(-50%)`;
      el.style.opacity = "1";
    });
  });
  return (
    <>
      {labels.map((l, i) => (
        <object3D
          key={l.title}
          position={l.position}
          ref={(o) => {
            anchors.current[i] = o;
          }}
        />
      ))}
    </>
  );
}

function Rig({
  children,
  pointer,
}: {
  children: React.ReactNode;
  pointer: React.RefObject<{ x: number; y: number }>;
}) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }, delta) => {
    const g = group.current;
    if (!g) return;
    const t = clock.getElapsedTime();
    const { x, y } = pointer.current;
    const k = 1 - Math.pow(0.001, delta);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, -0.22 + x * 0.3 + Math.sin(t * 0.15) * 0.06, k * 0.6);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, y * 0.12, k * 0.6);
    g.position.y = Math.sin(t * 0.7) * 0.06;
  });
  return (
    <group position={[-0.45, 0, 0.45]}>
      <group ref={group}>{children}</group>
    </group>
  );
}

export default function StackScene({
  theme,
  active,
  onReady,
}: {
  theme: "dark" | "light";
  active: boolean;
  onReady?: () => void;
}) {
  const p = palettes[theme];
  const pointer = useRef({ x: 0, y: 0 });
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labels: LabelDef[] = [
    { position: [1.9, LAYER_Y.ui + 0.05, -1.45], title: "UI", tech: "React · Next · Angular", color: p.ui },
    { position: [1.9, LAYER_Y.api + 0.05, -1.45], title: "API", tech: "Node · Express", color: p.api },
    {
      position: [1.9, LAYER_Y.data + 0.05, -1.45],
      title: "DATA",
      tech: "PostgreSQL · MongoDB",
      color: p.data,
    },
  ];

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="relative h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [6.5, 5.0, 6.5], fov: 34, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ camera }) => {
          camera.lookAt(0, -0.1, 0);
          onReady?.();
        }}
        style={{ touchAction: "pan-y" }}
        aria-hidden
      >
        <ambientLight intensity={theme === "dark" ? 0.55 : 0.95} />
        <directionalLight position={[4, 6, 3]} intensity={theme === "dark" ? 1.1 : 1.4} />
        <pointLight position={[-3, 1, -2]} intensity={6} color={p.api} distance={8} />
        <Rig pointer={pointer}>
          <Slab y={LAYER_Y.data} edge={p.data} color={p.slab} gridColor={p.grid} />
          <Slab y={LAYER_Y.api} edge={p.api} color={p.slab} gridColor={p.grid} />
          <Slab y={LAYER_Y.ui} edge={p.slabEdge} color={p.slab} gridColor={p.grid} />
          <UiNodes a={p.ui} b={p.uiAlt} />
          <ApiNodes color={p.api} />
          <DbNodes color={p.data} />
          <Connections color={p.line} />
          <Packets request={p.request} response={p.response} />
          <LabelTracker labels={labels} refs={labelRefs} />
        </Rig>
      </Canvas>
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {labels.map((l, i) => (
          <div
            key={l.title}
            ref={(el) => {
              labelRefs.current[i] = el;
            }}
            className="absolute top-0 left-0 pl-3 font-mono whitespace-nowrap opacity-0 transition-opacity duration-500"
          >
            <div style={{ color: l.color }} className="text-[11px] font-semibold tracking-[0.14em]">
              {l.title}
            </div>
            <div style={{ color: p.label }} className="mt-0.5 text-[10.5px]">
              {l.tech}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
