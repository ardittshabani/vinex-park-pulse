import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import type { Photo } from "@/lib/photo";
import type { HeroSceneProps } from "./HeroScene";
import type { ScenePreset } from "./presets";

/**
 * Home page hero: the opening of an architectural film about a Vinex Park render.
 *
 * - The poster (the render, framed exactly like the camera's resting view) paints first:
 *   it is the page's largest element and the fallback for every case below.
 * - On devices with a real GPU, React Three Fiber is loaded after first paint and rebuilds the
 *   render in 3D. The camera opens on the preset's starting shot (./presets.ts) and travels back
 *   to rest, then holds still; the mouse turns the view a little.
 * - The headline is uncovered in thin horizontal bands, like floor slabs, then the text, the
 *   buttons and the location follow. This is CSS, so it also runs before or without JavaScript.
 *
 * No WebGL, software rendering, data saver, a slow frame rate, a lost context or reduced motion:
 * the poster and the text stay, nothing else runs.
 */

type Props = {
  title: string;
  subtitle: string;
  location: string;
  photo: Photo;
  /** Depth map and opening shot for this photo. */
  preset: ScenePreset;
  children?: ReactNode;
};

// The opening plays once per page load; client-side returns to the home page start settled.
let playedThisLoad = false;
const INTRO_WINDOW_MS = 1600; // the scene must be ready while the curtain is still up

const CSS = `
/* Poster: fills the hero (see ./framing.ts, COVER). A portrait render (.vh-stage) instead stands
   full height on the right of wide screens and fades into the green (STAGE). */
.vh-poster { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 41%; transform: scale(1.1); }
.vh-shade { background: linear-gradient(to top, var(--espresso) 0%, color-mix(in oklab, var(--espresso) 72%, transparent) 40%, color-mix(in oklab, var(--espresso) 25%, transparent) 75%, transparent 100%); }
/* A white façade needs a deeper shadow for cream text on a phone. */
.vh-stage .vh-shade { background: linear-gradient(to top, var(--espresso) 0%, color-mix(in oklab, var(--espresso) 88%, transparent) 45%, color-mix(in oklab, var(--espresso) 55%, transparent) 75%, color-mix(in oklab, var(--espresso) 25%, transparent) 100%); }
@media (min-aspect-ratio: 1/1) {
  .vh-text { max-width: 44rem; }
  .vh-shade {
    background:
      linear-gradient(to top, var(--espresso) 0%, color-mix(in oklab, var(--espresso) 55%, transparent) 38%, transparent 72%),
      linear-gradient(to right, color-mix(in oklab, var(--espresso) 50%, transparent), transparent 62%);
  }
  .vh-stage .vh-poster {
    inset: auto; top: 50%; left: 66%; height: 106%; width: auto; max-width: none; object-fit: fill;
    transform: translate(-50%, -50%);
    -webkit-mask-image: linear-gradient(to right, transparent, #000 16%, #000 84%, transparent), linear-gradient(to bottom, transparent, #000 12%);
    -webkit-mask-composite: source-in;
    mask-image: linear-gradient(to right, transparent, #000 16%, #000 84%, transparent), linear-gradient(to bottom, transparent, #000 12%);
    mask-composite: intersect;
  }
  .vh-stage .vh-text { max-width: min(36rem, 38%); }
  .vh-stage .vh-shade { background: linear-gradient(to top, var(--espresso) 0%, color-mix(in oklab, var(--espresso) 45%, transparent) 30%, transparent 60%); }
}
@property --vh-open { syntax: "<percentage>"; inherits: false; initial-value: 100%; }
.vh-scene { opacity: 0; transition: opacity 1.2s ease; }
.vh-scene[data-on="true"] { opacity: 1; }
@media (prefers-reduced-motion: no-preference) {
  .vh-play .vh-curtain { animation: vh-curtain 1.3s cubic-bezier(.6,0,.2,1) .35s both; }
  .vh-play .vh-title {
    -webkit-mask-size: 100% 0.13em; mask-size: 100% 0.13em;
    -webkit-mask-repeat: repeat-y; mask-repeat: repeat-y;
    animation: vh-slabs 1.6s cubic-bezier(.65,0,.25,1) 2s both;
  }
  .vh-play .vh-sub { animation: vh-rise 1.1s cubic-bezier(.16,1,.3,1) 3.05s both; }
  .vh-play .vh-cta > div > * { animation: vh-rise 0.9s cubic-bezier(.16,1,.3,1) both; }
  .vh-play .vh-cta > div > :nth-child(1) { animation-delay: 3.45s; }
  .vh-play .vh-cta > div > :nth-child(2) { animation-delay: 3.55s; }
  .vh-play .vh-cta > div > :nth-child(3) { animation-delay: 3.65s; }
  .vh-play .vh-place { animation: vh-fade 1.4s ease 4.1s both; }
}
@keyframes vh-curtain { to { opacity: 0; visibility: hidden; } }
@keyframes vh-slabs {
  0% {
    --vh-open: 0%;
    transform: translateY(0.12em);
    -webkit-mask-image: linear-gradient(to top, #000 var(--vh-open), transparent var(--vh-open));
    mask-image: linear-gradient(to top, #000 var(--vh-open), transparent var(--vh-open));
  }
  99% {
    --vh-open: 100%;
    transform: none;
    -webkit-mask-image: linear-gradient(to top, #000 var(--vh-open), transparent var(--vh-open));
    mask-image: linear-gradient(to top, #000 var(--vh-open), transparent var(--vh-open));
  }
  100% { --vh-open: 100%; transform: none; -webkit-mask-image: none; mask-image: none; }
}
@keyframes vh-rise { from { transform: translateY(14px); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes vh-fade { from { opacity: 0; } to { opacity: 1; } }
`;

/** The hero's computed background as display-space RGB in 0..1 (CSS colours may be oklch). */
function backgroundRgb(el: HTMLElement): [number, number, number] {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return [0.06, 0.18, 0.12];
  ctx.fillStyle = getComputedStyle(el).backgroundColor;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

/** True when WebGL2 runs on a real GPU. Software renderers would stall the page. */
function hasGpu() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(
      info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
    );
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

export function CinematicHero({ title, subtitle, location, photo, preset, children }: Props) {
  const hostRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [play] = useState(() => !playedThisLoad);
  const [Scene, setScene] = useState<ComponentType<HeroSceneProps> | null>(null);
  const [sceneProps, setSceneProps] = useState<Omit<HeroSceneProps, "onReady" | "onFail"> | null>(
    null,
  );
  const [sceneOn, setSceneOn] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    playedThisLoad = true;
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The 3D chunk (React Three Fiber + three.js) is about 250 KB: skip it on data saver, slow
    // connections and low-memory phones, and wherever WebGL would run without a GPU.
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean; effectiveType?: string };
    };
    const slowNet =
      nav.connection?.saveData || /(^|-)(2g|3g)$/.test(nav.connection?.effectiveType ?? "");
    const lowMemory = host.clientWidth < 768 && (nav.deviceMemory ?? 4) < 4;
    if (slowNet || lowMemory || !hasGpu()) return;

    const mountedAt = performance.now();
    let cancelled = false;
    const boot = () =>
      import("./HeroScene").then((m) => {
        if (cancelled) return;
        const img = imgRef.current;
        setSceneProps({
          host,
          colorUrl: img?.currentSrc || photo.src,
          preset,
          imageAspect: photo.width / photo.height,
          playIntro: play && performance.now() - mountedAt < INTRO_WINDOW_MS,
          lite: host.clientWidth < 768,
          background: backgroundRgb(host),
        });
        setScene(() => m.HeroScene);
      });
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => void boot(), { timeout: 300 })
      : window.setTimeout(() => void boot(), 100);
    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, [photo, preset, play]);

  return (
    <section
      ref={hostRef}
      className={`relative w-full overflow-hidden dark-band min-h-[92svh] flex items-end ${play ? "vh-play" : ""} ${photo.width < photo.height ? "vh-stage" : ""}`}
    >
      <style>{CSS}</style>

      {/* Poster: framed like the camera's resting view (see ./framing.ts). */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <picture>
          <source type="image/avif" srcSet={photo.avif} sizes="100vw" />
          <source type="image/webp" srcSet={photo.webp} sizes="100vw" />
          <img
            ref={imgRef}
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt=""
            className="vh-poster"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        {Scene && sceneProps && !failed && (
          <div className="vh-scene absolute inset-0" data-on={sceneOn}>
            <Scene
              {...sceneProps}
              onReady={() => setSceneOn(true)}
              onFail={() => {
                setSceneOn(false);
                setFailed(true);
              }}
            />
          </div>
        )}
      </div>

      {/* Forest-green shadow under the text, so cream type reads on any part of the render. */}
      <div className="vh-shade absolute inset-0" aria-hidden="true" />

      {play && (
        <div
          className="vh-curtain pointer-events-none absolute inset-0 bg-espresso motion-reduce:hidden"
          aria-hidden="true"
        />
      )}

      <div className="relative container-luxe w-full pt-32 pb-12 md:pb-20">
        <div className="vh-text">
          <h1 className="vh-title text-5xl md:text-6xl xl:text-7xl leading-[0.98] tracking-[-0.015em] text-balance text-cream">
            {title}
          </h1>
          <p className="vh-sub mt-7 max-w-[34rem] text-base md:text-lg leading-relaxed text-cream/85">
            {subtitle}
          </p>
          <div className="vh-cta">{children}</div>
          <p className="vh-place mt-8 text-sm text-gold-soft/90">{location}</p>
        </div>
      </div>
    </section>
  );
}
