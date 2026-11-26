import { useMemo } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

/**
 * Illustrative massing model of the masterplan: simple volumes for the two
 * residential blocks (9 floors each), the shopping centre and the park.
 * It is not the architect's model and is not to scale.
 */

const FLOOR = 0.9; // scene units per storey
const BLOCKS = [
  { name: "Block 1", pos: [-5.5, 0, -1] as const, size: [6, 9 * FLOOR, 16] as const },
  { name: "Block 2", pos: [6.5, 0, -4] as const, size: [6, 9 * FLOOR, 11] as const },
];
const MALL = { pos: [0.5, 0, 9] as const, size: [14, 2.6, 4.5] as const };

const COLORS = {
  ground: "#d9ddc9",
  park: "#7d9a6a",
  block: "#5f7f69",
  mall: "#c9a86a",
  trunk: "#5b4a36",
  canopy: "#4f7a4f",
};

function Trees() {
  const trees = useMemo(() => {
    const items: { x: number; z: number; s: number }[] = [];
    // A loose cluster in the park area, deterministic so it never shifts between renders.
    for (let i = 0; i < 26; i++) {
      const a = i * 2.399963; // golden angle
      const r = 1.2 + 0.3 * Math.sqrt(i) * 0.9;
      items.push({ x: 0.5 + Math.cos(a) * r, z: -2 + Math.sin(a) * r, s: 0.75 + ((i * 37) % 10) / 25 });
    }
    return items;
  }, []);
  return (
    <>
      {trees.map((t, i) => (
        <group key={i} position={[t.x, 0, t.z]} scale={t.s}>
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.07, 0.1, 0.7, 8]} />
            <meshStandardMaterial color={COLORS.trunk} />
          </mesh>
          <mesh position={[0, 1.0, 0]}>
            <sphereGeometry args={[0.45, 16, 12]} />
            <meshStandardMaterial color={COLORS.canopy} roughness={0.9} />
          </mesh>
        </group>
      ))}
    </>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#f6f7ef"]} />
      <hemisphereLight args={["#ffffff", "#9aa58c", 1.5]} />
      <directionalLight position={[16, 22, 12]} intensity={1.6} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color={COLORS.ground} />
      </mesh>

      {/* Park: a flat green lawn in the centre of the masterplan */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.5, 0.01, -2]}>
        <circleGeometry args={[3.4, 48]} />
        <meshStandardMaterial color={COLORS.park} />
      </mesh>
      <Trees />

      {BLOCKS.map((b) => (
        <mesh key={b.name} position={[b.pos[0], b.size[1] / 2, b.pos[2]]}>
          <boxGeometry args={b.size} />
          <meshStandardMaterial color={COLORS.block} roughness={0.7} />
        </mesh>
      ))}

      {/* Shopping centre */}
      <mesh position={[MALL.pos[0], MALL.size[1] / 2, MALL.pos[2]]}>
        <boxGeometry args={MALL.size} />
        <meshStandardMaterial color={COLORS.mall} roughness={0.6} />
      </mesh>
    </>
  );
}

/** Re-render only when the camera moves, so an idle model costs almost nothing. */
function DemandOrbit() {
  const { invalidate } = useThree();
  return (
    <OrbitControls
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={6}
      maxDistance={44}
      maxPolarAngle={Math.PI / 2.05}
      target={[0, 1.5, -1]}
      onChange={() => invalidate()}
    />
  );
}

export default function MassingScene() {
  return (
    <div className="relative w-full h-[60vh] min-h-[380px] rounded-md overflow-hidden border border-foreground/10 bg-secondary/40">
      <Canvas
        frameloop="demand"
        dpr={[1, 1.75]}
        shadows={false}
        camera={{ position: [30, 24, 30], fov: 38 }}
        gl={{ antialias: true, powerPreference: "low-power" }}
      >
        <Scene />
        <DemandOrbit />
      </Canvas>
      <div className="pointer-events-none absolute left-4 bottom-4 rounded bg-background/85 px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-foreground/70">
        Illustrative massing · not to scale
      </div>
    </div>
  );
}
