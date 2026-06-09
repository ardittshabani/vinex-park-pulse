import { useRef, type CSSProperties } from "react";

/**
 * Procedural CSS-only 3D massing of the Vinex Park complex.
 * No external libraries — pure CSS 3D transforms.
 */

type Volume = {
  w: number;   // width (x)
  d: number;   // depth (z)
  h: number;   // height (y)
  x: number;   // ground offset x
  z: number;   // ground offset z
  tone?: "light" | "dark" | "gold";
};

// Stylised cluster: two towers, low-rise wings, plaza in the middle.
const VOLUMES: Volume[] = [
  { w: 70,  d: 70,  h: 220, x: -90, z: -40, tone: "dark" },   // tall tower L
  { w: 60,  d: 60,  h: 180, x:  90, z:  20, tone: "light" },  // tall tower R
  { w: 130, d: 50,  h:  70, x: -30, z:  90, tone: "light" },  // front low-rise
  { w: 50,  d: 110, h:  90, x: -110, z:  70, tone: "gold"  }, // L wing
  { w: 50,  d: 90,  h:  80, x:  110, z: -50, tone: "light" }, // R wing
  { w: 80,  d: 40,  h:  50, x:  10, z: -90, tone: "dark"  },  // back block
];

const TONES: Record<NonNullable<Volume["tone"]>, { face: string; top: string; edge: string }> = {
  light: {
    face: "linear-gradient(180deg, rgba(245,240,232,0.95), rgba(210,200,185,0.85))",
    top:  "linear-gradient(135deg, #f5f0e8, #d8cebd)",
    edge: "rgba(180,150,90,0.55)",
  },
  dark: {
    face: "linear-gradient(180deg, rgba(38,38,40,0.95), rgba(20,20,22,0.95))",
    top:  "linear-gradient(135deg, #3a3a3c, #1a1a1c)",
    edge: "rgba(212,175,110,0.55)",
  },
  gold: {
    face: "linear-gradient(180deg, rgba(212,175,110,0.9), rgba(150,115,55,0.9))",
    top:  "linear-gradient(135deg, #e3c98a, #a98847)",
    edge: "rgba(255,235,180,0.7)",
  },
};

function Box({ vol }: { vol: Volume }) {
  const tone = TONES[vol.tone ?? "light"];
  const { w, d, h, x, z } = vol;
  const half = (n: number) => n / 2;

  const faceBase: CSSProperties = {
    background: tone.face,
    border: `1px solid ${tone.edge}`,
    boxShadow: "inset 0 0 40px rgba(0,0,0,0.18)",
  };
  // Faux window grid using repeating gradient.
  const windowed: CSSProperties = {
    ...faceBase,
    backgroundImage: `${tone.face}, repeating-linear-gradient(90deg, transparent 0 14px, rgba(0,0,0,0.18) 14px 15px), repeating-linear-gradient(0deg, transparent 0 18px, rgba(0,0,0,0.22) 18px 19px)`,
    backgroundBlendMode: "normal, multiply, multiply",
  };

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: w,
        height: h,
        transformStyle: "preserve-3d",
        transform: `translate3d(${x - half(w)}px, ${-h}px, ${z - half(d)}px)`,
      }}
    >
      {/* Front */}
      <div className="face-3d" style={{ ...windowed, width: w, height: h, transform: `translateZ(${half(d)}px)` }} />
      {/* Back */}
      <div className="face-3d" style={{ ...windowed, width: w, height: h, transform: `translateZ(${-half(d)}px) rotateY(180deg)` }} />
      {/* Left */}
      <div className="face-3d" style={{ ...windowed, width: d, height: h, transform: `translateX(${-half(w)}px) rotateY(-90deg)`, left: 0, top: 0 }} />
      {/* Right */}
      <div className="face-3d" style={{ ...windowed, width: d, height: h, transform: `translateX(${half(w)}px) rotateY(90deg)`, left: `calc(100% - ${d}px)`, top: 0 }} />
      {/* Top */}
      <div
        className="face-3d"
        style={{
          width: w,
          height: d,
          background: tone.top,
          border: `1px solid ${tone.edge}`,
          transform: `rotateX(-90deg) translateZ(${half(d)}px) translateY(${half(d) - half(h)}px)`,
          top: 0, left: 0,
          position: "absolute",
        }}
      />
    </div>
  );
}

export function Building3D() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = sceneRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty("--tilt-y", `${px * 14}deg`);
      el.style.setProperty("--tilt-x", `${-py * 8}deg`);
    });
  };

  const onLeave = () => {
    const el = sceneRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", `0deg`);
    el.style.setProperty("--tilt-y", `0deg`);
  };

  return (
    <div
      className="scene-3d relative h-[440px] md:h-[560px] w-full select-none"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      aria-hidden="true"
    >
      <div ref={sceneRef} className="scene-3d-stage absolute inset-0 mx-auto" style={{ width: "100%", height: "100%" }}>
        {/* Ground plane */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 520,
            height: 380,
            transform: "translate(-50%, 0) rotateX(-90deg)",
            background:
              "radial-gradient(ellipse at center, rgba(212,175,110,0.18), rgba(20,20,22,0) 70%), linear-gradient(135deg, #1a1a1c, #0c0c0e)",
            border: "1px solid rgba(212,175,110,0.25)",
            boxShadow: "0 60px 120px -20px rgba(0,0,0,0.55)",
          }}
        />
        {/* Plaza accent */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 90,
            height: 90,
            transform: "translate(-50%, -1px) rotateX(-90deg)",
            background: "radial-gradient(circle, rgba(212,175,110,0.55), rgba(212,175,110,0) 70%)",
          }}
        />
        {VOLUMES.map((v, i) => (
          <Box key={i} vol={v} />
        ))}
      </div>
      {/* Soft vignette */}
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(10,10,12,0.55) 100%)" }} />
    </div>
  );
}
