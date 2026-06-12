import { useRef, type CSSProperties } from "react";

/**
 * Procedural CSS-only 3D massing of the Vinex Park complex — monochrome,
 * ornament-free version. Pure CSS 3D transforms; no external libraries.
 */

type Volume = {
  w: number; d: number; h: number;
  x: number; z: number;
  tone?: "light" | "mid" | "dark";
};

const VOLUMES: Volume[] = [
  { w: 70,  d: 70,  h: 220, x: -90, z: -40, tone: "dark"  },
  { w: 60,  d: 60,  h: 180, x:  90, z:  20, tone: "mid"   },
  { w: 130, d: 50,  h:  70, x: -30, z:  90, tone: "light" },
  { w: 50,  d: 110, h:  90, x: -110, z: 70, tone: "mid"   },
  { w: 50,  d: 90,  h:  80, x:  110, z: -50, tone: "light"},
  { w: 80,  d: 40,  h:  50, x:  10,  z: -90, tone: "dark" },
];

const TONES: Record<NonNullable<Volume["tone"]>, { face: string; top: string; edge: string }> = {
  light: {
    face: "linear-gradient(180deg, rgba(245,245,240,1), rgba(220,220,215,1))",
    top:  "linear-gradient(135deg, #f5f5f0, #d8d8d2)",
    edge: "rgba(40,60,45,0.20)",
  },
  mid: {
    face: "linear-gradient(180deg, rgba(170,180,170,1), rgba(120,135,125,1))",
    top:  "linear-gradient(135deg, #aab5aa, #7a877d)",
    edge: "rgba(20,40,25,0.30)",
  },
  dark: {
    face: "linear-gradient(180deg, rgba(50,70,55,1), rgba(28,42,33,1))",
    top:  "linear-gradient(135deg, #3a523f, #1a2c20)",
    edge: "rgba(255,255,255,0.10)",
  },
};

function Box({ vol }: { vol: Volume }) {
  const tone = TONES[vol.tone ?? "light"];
  const { w, d, h, x, z } = vol;
  const half = (n: number) => n / 2;

  const faceBase: CSSProperties = {
    background: tone.face,
    border: `1px solid ${tone.edge}`,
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
      <div className="face-3d" style={{ ...faceBase, width: w, height: h, transform: `translateZ(${half(d)}px)` }} />
      <div className="face-3d" style={{ ...faceBase, width: w, height: h, transform: `translateZ(${-half(d)}px) rotateY(180deg)` }} />
      <div className="face-3d" style={{ ...faceBase, width: d, height: h, transform: `translateX(${-half(w)}px) rotateY(-90deg)`, left: 0, top: 0 }} />
      <div className="face-3d" style={{ ...faceBase, width: d, height: h, transform: `translateX(${half(w)}px) rotateY(90deg)`, left: `calc(100% - ${d}px)`, top: 0 }} />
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
      el.style.setProperty("--tilt-y", `${px * 12}deg`);
      el.style.setProperty("--tilt-x", `${-py * 6}deg`);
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
      className="scene-3d relative h-[420px] md:h-[520px] w-full select-none"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      aria-hidden="true"
    >
      <div ref={sceneRef} className="scene-3d-stage absolute inset-0 mx-auto" style={{ width: "100%", height: "100%" }}>
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 520,
            height: 380,
            transform: "translate(-50%, 0) rotateX(-90deg)",
            background:
              "radial-gradient(ellipse at center, rgba(120,140,125,0.25), rgba(0,0,0,0) 70%)",
            borderTop: "1px solid rgba(40,60,45,0.15)",
          }}
        />
        {VOLUMES.map((v, i) => (
          <Box key={i} vol={v} />
        ))}
      </div>
    </div>
  );
}
