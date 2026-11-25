import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Bounds,
  useGLTF,
  Center,
} from "@react-three/drei";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";

/**
 * Viewer3D
 * ------------------------------------------------------------------
 * Lightweight, responsive 3D model viewer powered by Three.js via
 * react-three-fiber. Supports .glb, .gltf and .obj formats.
 *
 * Controls:
 *   • Drag       — rotate
 *   • Scroll     — zoom (pinch on touch)
 *   • Right-drag — pan  (two-finger drag on touch)
 *
 * To use your own model, pass a `src` URL pointing to a .glb / .gltf / .obj
 * file (anywhere reachable by the browser — public folder, CDN, or an
 * uploaded Lovable asset URL). Default example loads a small public GLB.
 */

type ViewMode = "solid" | "wireframe" | "transparent";

export interface Viewer3DProps {
  src?: string;
  /** Optional file extension hint when the URL has no extension */
  format?: "glb" | "gltf" | "obj";
  className?: string;
}

// A small, free GLB hosted by the three.js examples server. Replace with
// your own asset URL whenever you like.
const DEFAULT_MODEL =
  "https://threejs.org/examples/models/gltf/DamagedHelmet/glTF-Binary/DamagedHelmet.glb";

function inferFormat(url: string): "glb" | "gltf" | "obj" {
  const u = url.toLowerCase().split("?")[0];
  if (u.endsWith(".obj")) return "obj";
  if (u.endsWith(".gltf")) return "gltf";
  return "glb";
}

/** Apply the current view mode to every mesh material in the scene. */
function applyViewMode(root: THREE.Object3D, mode: ViewMode) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    mats.forEach((m) => {
      const mat = m as THREE.MeshStandardMaterial;
      if (!mat) return;
      mat.wireframe = mode === "wireframe";
      mat.transparent = mode === "transparent";
      mat.opacity = mode === "transparent" ? 0.45 : 1;
      mat.depthWrite = mode !== "transparent";
      mat.needsUpdate = true;
    });
  });
}

/** Loads a GLB / glTF model and exposes optional animations. */
function GLTFModel({
  url,
  mode,
  playing,
}: {
  url: string;
  mode: ViewMode;
  playing: boolean;
}) {
  const { scene, animations } = useGLTF(url);

  // Clone so React-strict mode + re-renders don't mutate the cached scene.
  const cloned = useMemo(() => scene.clone(true), [scene]);
  const mixer = useMemo(
    () => (animations.length ? new THREE.AnimationMixer(cloned) : null),
    [animations, cloned]
  );

  useEffect(() => {
    if (!mixer) return;
    const actions = animations.map((clip) => mixer.clipAction(clip));
    actions.forEach((a) => a.reset().play());
    return () => {
      actions.forEach((a) => a.stop());
      mixer.stopAllAction();
    };
  }, [mixer, animations]);

  useEffect(() => {
    applyViewMode(cloned, mode);
  }, [cloned, mode]);

  useFrame((_, dt) => {
    if (mixer && playing) mixer.update(dt);
  });

  return <primitive object={cloned} />;
}

/** Loads an .obj file using Three's OBJLoader. */
function OBJModel({ url, mode }: { url: string; mode: ViewMode }) {
  const [obj, setObj] = useState<THREE.Group | null>(null);

  useEffect(() => {
    const loader = new OBJLoader();
    loader.load(url, (group) => {
      // Give OBJ a default standard material for nicer lighting.
      group.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.material = new THREE.MeshStandardMaterial({
            color: 0xc9b27a,
            metalness: 0.2,
            roughness: 0.6,
          });
        }
      });
      setObj(group);
    });
  }, [url]);

  useEffect(() => {
    if (obj) applyViewMode(obj, mode);
  }, [obj, mode]);

  if (!obj) return null;
  return <primitive object={obj} />;
}

/** Loads .gltf (JSON) explicitly through GLTFLoader for non-binary files. */
function GLTFJsonModel({
  url,
  mode,
  playing,
}: {
  url: string;
  mode: ViewMode;
  playing: boolean;
}) {
  const [data, setData] = useState<{
    scene: THREE.Group;
    animations: THREE.AnimationClip[];
  } | null>(null);

  useEffect(() => {
    const loader = new GLTFLoader();
    loader.load(url, (gltf) => {
      setData({ scene: gltf.scene, animations: gltf.animations });
    });
  }, [url]);

  const mixer = useMemo(
    () =>
      data && data.animations.length
        ? new THREE.AnimationMixer(data.scene)
        : null,
    [data]
  );

  useEffect(() => {
    if (!mixer || !data) return;
    const actions = data.animations.map((c) => mixer.clipAction(c).play());
    return () => {
      actions.forEach((a) => a.stop());
      mixer.stopAllAction();
    };
  }, [mixer, data]);

  useEffect(() => {
    if (data) applyViewMode(data.scene, mode);
  }, [data, mode]);

  useFrame((_, dt) => {
    if (mixer && playing) mixer.update(dt);
  });

  if (!data) return null;
  return <primitive object={data.scene} />;
}

/**
 * Shown while the model downloads. Pure 3D on purpose: a DOM overlay (drei Html)
 * inside Suspense crashes React when the fallback is removed after loading.
 */
function Loader() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.x += dt * 0.8;
      ref.current.rotation.y += dt * 1.1;
    }
  });
  return (
    <mesh ref={ref}>
      <boxGeometry args={[0.6, 0.6, 0.6]} />
      <meshBasicMaterial color="#c9a86a" wireframe />
    </mesh>
  );
}

export function Viewer3D({ src = DEFAULT_MODEL, format, className }: Viewer3DProps) {
  const fmt = format ?? inferFormat(src);
  const [mode, setMode] = useState<ViewMode>("solid");
  const [playing, setPlaying] = useState(true);
  const [ambient, setAmbient] = useState(0.6);
  const [directional, setDirectional] = useState(1.2);
  const dirRef = useRef<THREE.DirectionalLight>(null);

  return (
    <div
      className={`relative w-full h-[70vh] min-h-[420px] rounded-lg overflow-hidden bg-gradient-to-b from-charcoal to-black border border-border ${className ?? ""}`}
    >
      <Canvas
        camera={{ position: [2.5, 1.6, 3.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        shadows
      >
        <color attach="background" args={["#0b0b0c"]} />
        <ambientLight intensity={ambient} />
        <directionalLight
          ref={dirRef}
          position={[5, 8, 5]}
          intensity={directional}
          castShadow
        />
        {/* Local fill light: no remote HDR download, so nothing external can break the scene. */}
        <hemisphereLight args={["#ffffff", "#2a2f2a", 0.9]} />
        <Suspense fallback={<Loader />}>
          <Bounds fit clip observe margin={1.2}>
            <Center>
              {fmt === "obj" ? (
                <OBJModel url={src} mode={mode} />
              ) : fmt === "gltf" ? (
                <GLTFJsonModel url={src} mode={mode} playing={playing} />
              ) : (
                <GLTFModel url={src} mode={mode} playing={playing} />
              )}
            </Center>
          </Bounds>
        </Suspense>
        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.08}
          enablePan
          enableZoom
          touches={{ ONE: 0, TWO: 2 }} // rotate / dolly+pan
        />
      </Canvas>

      {/* Floating control panel */}
      <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2 pointer-events-none">
        <div className="pointer-events-auto flex gap-1 bg-charcoal/70 backdrop-blur-md border border-cream/10 rounded-md p-1">
          {(["solid", "wireframe", "transparent"] as ViewMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] rounded transition-colors ${
                mode === m
                  ? "bg-gold text-charcoal"
                  : "text-cream/70 hover:text-gold"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <button
          onClick={() => setPlaying((p) => !p)}
          className="pointer-events-auto px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] bg-charcoal/70 backdrop-blur-md border border-cream/10 rounded-md text-cream/80 hover:text-gold"
        >
          {playing ? "Pause animation" : "Play animation"}
        </button>
      </div>

      {/* Light sliders */}
      <div className="absolute bottom-4 left-4 right-4 grid sm:grid-cols-2 gap-3 pointer-events-none">
        <div className="pointer-events-auto bg-charcoal/70 backdrop-blur-md border border-cream/10 rounded-md px-3 py-2">
          <label className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-cream/70 mb-1">
            Ambient <span className="text-gold">{ambient.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min={0}
            max={3}
            step={0.05}
            value={ambient}
            onChange={(e) => setAmbient(parseFloat(e.target.value))}
            className="w-full accent-gold"
          />
        </div>
        <div className="pointer-events-auto bg-charcoal/70 backdrop-blur-md border border-cream/10 rounded-md px-3 py-2">
          <label className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-cream/70 mb-1">
            Directional <span className="text-gold">{directional.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min={0}
            max={5}
            step={0.05}
            value={directional}
            onChange={(e) => setDirectional(parseFloat(e.target.value))}
            className="w-full accent-gold"
          />
        </div>
      </div>
    </div>
  );
}

// Preload the default model for snappier first paint.
useGLTF.preload(DEFAULT_MODEL);

export default Viewer3D;
