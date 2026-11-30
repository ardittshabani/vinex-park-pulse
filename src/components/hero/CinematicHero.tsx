import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Photo } from "@/lib/photo";
import depthUrl from "@/assets/hero/hero-park-depth.webp";

/**
 * Home page hero, staged like the opening shot of an architectural film.
 *
 * 1. The still render paints immediately (it is the page's largest element and the fallback).
 * 2. A dark curtain lifts while letterbox bars frame the shot.
 * 3. A lazily loaded WebGL scene (./scene) rebuilds the same render in 3D and pulls the camera
 *    back from the foreground as focus racks to the park; afterwards the mouse orbits the view.
 * 4. Eyebrow, headline (word by word), text, buttons and figures arrive in sequence.
 *
 * Without WebGL, or with reduced motion, the still photo and plain text remain. The curtain
 * and text timing are CSS, so they also run before (or without) JavaScript.
 */

type Props = {
  eyebrow: string;
  title: string;
  subtitle: string;
  photo: Photo;
  stats: { value: string; label: string }[];
  children?: ReactNode;
};

// The opening plays once per page load; client-side returns to the home page start settled.
let playedThisLoad = false;
const INTRO_WINDOW_MS = 1800; // scene must be ready before the curtain lifts to play the intro

const CSS = `
.vh-canvas { opacity: 0; transition: opacity 1.4s ease; }
.vh-canvas[data-on="true"] { opacity: 1; }
.vh-mask { display: inline-block; overflow: clip; overflow-clip-margin: 0.25em; vertical-align: bottom; padding-bottom: 0.08em; margin-bottom: -0.08em; }
@media (prefers-reduced-motion: no-preference) {
  .vh-play .vh-curtain { animation: vh-fade-out 1.5s cubic-bezier(.6,0,.2,1) .6s both; }
  .vh-play .vh-bar { animation: vh-bar 2.6s cubic-bezier(.7,0,.15,1) 2.4s both; }
  .vh-play .vh-eyebrow { animation: vh-wipe 1.2s cubic-bezier(.65,0,.2,1) 1.25s both; }
  .vh-play .vh-word { display: inline-block; animation: vh-word 1.5s cubic-bezier(.16,1,.3,1) both; animation-delay: calc(1.55s + var(--i) * 0.11s); }
  .vh-play .vh-sub { animation: vh-rise 1.2s cubic-bezier(.16,1,.3,1) 2.55s both; }
  .vh-play .vh-cta > div > * { animation: vh-rise 1s cubic-bezier(.16,1,.3,1) both; }
  .vh-play .vh-cta > div > :nth-child(1) { animation-delay: 3.05s; }
  .vh-play .vh-cta > div > :nth-child(2) { animation-delay: 3.17s; }
  .vh-play .vh-cta > div > :nth-child(3) { animation-delay: 3.29s; }
  .vh-play .vh-stats { animation: vh-panel 1.4s cubic-bezier(.16,1,.3,1) 3.45s both; }
  .vh-play .vh-rule { animation: vh-grow 1.6s cubic-bezier(.65,0,.2,1) 3.2s both; }
}
@media (prefers-reduced-motion: reduce) {
  .vh-curtain, .vh-bar { display: none; }
}
@keyframes vh-fade-out { from { opacity: 1; } to { opacity: 0; visibility: hidden; } }
@keyframes vh-bar { from { transform: scaleY(1); } to { transform: scaleY(0); } }
@keyframes vh-wipe { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
@keyframes vh-word {
  from { transform: translateY(108%) rotate(2deg); filter: blur(10px); opacity: 0; }
  60% { filter: blur(0); opacity: 1; }
  to { transform: none; filter: blur(0); opacity: 1; }
}
@keyframes vh-rise { from { transform: translateY(18px); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes vh-panel { from { clip-path: inset(100% 0 0 0); transform: translateY(24px); opacity: 0; } to { clip-path: inset(0 0 0 0); transform: none; opacity: 1; } }
@keyframes vh-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
`;

export function CinematicHero({ eyebrow, title, subtitle, photo, stats, children }: Props) {
  const hostRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [play] = useState(() => !playedThisLoad);
  const [sceneOn, setSceneOn] = useState(false);

  useEffect(() => {
    playedThisLoad = true;
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mountedAt = performance.now();
    let stop: (() => void) | undefined;
    let cancelled = false;

    const boot = async () => {
      const { startScene } = await import("./scene");
      if (cancelled) return;
      const img = imgRef.current;
      stop = startScene({
        canvas,
        host,
        colorUrl: img?.currentSrc || photo.src,
        depthUrl,
        imageAspect: photo.width / photo.height,
        playIntro: play && performance.now() - mountedAt < INTRO_WINDOW_MS,
        onFirstFrame: () => !cancelled && setSceneOn(true),
        onFail: () => !cancelled && setSceneOn(false),
      });
    };
    // Start as soon as the browser is free, so the scene is ready under the curtain.
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => void boot(), { timeout: 400 })
      : window.setTimeout(() => void boot(), 120);

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      stop?.();
    };
  }, [photo, play]);

  const words = title.split(" ");

  return (
    <section
      ref={hostRef}
      className={`relative w-full overflow-hidden dark-band min-h-[92svh] flex items-end ${play ? "vh-play" : ""}`}
    >
      <style>{CSS}</style>

      {/* Layer 1: the still render, painted first. Layer 2: the 3D scene, faded in over it. */}
      <div className="absolute inset-0" aria-hidden>
        <picture>
          <source type="image/avif" srcSet={photo.avif} sizes="100vw" />
          <source type="image/webp" srcSet={photo.webp} sizes="100vw" />
          <img
            ref={imgRef}
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt=""
            className="absolute inset-0 size-full object-cover"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <canvas ref={canvasRef} className="vh-canvas absolute inset-0 size-full" data-on={sceneOn} />
      </div>

      {/* Legibility: the same espresso gradient as other heroes, plus a soft left falloff behind the text. */}
      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/50 to-espresso/0" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/35 via-transparent to-transparent" aria-hidden />

      {/* Opening: curtain and letterbox bars (CSS only; removed for reduced motion). */}
      {play && (
        <>
          <div className="vh-bar pointer-events-none absolute inset-x-0 top-0 h-[10svh] origin-top bg-espresso" aria-hidden />
          <div className="vh-bar pointer-events-none absolute inset-x-0 bottom-0 h-[10svh] origin-bottom bg-espresso" aria-hidden />
          <div className="vh-curtain pointer-events-none absolute inset-0 bg-espresso" aria-hidden />
        </>
      )}

      <div className="relative container-luxe w-full pt-32 pb-12 md:pb-28">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="vh-eyebrow eyebrow !text-gold-soft [text-shadow:0_1px_10px_rgb(0_0_0/0.65)]">{eyebrow}</div>
            <h1 className="mt-5 text-5xl md:text-7xl xl:text-8xl text-balance [text-shadow:0_2px_30px_rgb(0_0_0/0.25)]">
              {words.map((w, i) => (
                <span key={`${w}-${i}`}>
                  {i > 0 && " "}
                  <span className="vh-mask">
                    <span className="vh-word" style={{ ["--i" as string]: i }}>
                      {w}
                    </span>
                  </span>
                </span>
              ))}
            </h1>
            <p className="vh-sub mt-6 max-w-2xl text-base md:text-lg text-cream/85">{subtitle}</p>
            <div className="vh-cta">{children}</div>
          </div>
          {stats.length > 0 && (
            <div className="lg:col-span-4 hidden md:block">
              <dl className="vh-stats grid grid-cols-2 gap-x-6 gap-y-5 p-6 rounded-md border border-cream/15 bg-espresso/35 backdrop-blur-md">
                <div className="vh-rule col-span-2 h-px origin-left bg-gold/60" aria-hidden />
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col justify-between">
                    <dt className="text-[10px] uppercase tracking-[0.22em] text-cream/65">{s.label}</dt>
                    <dd className="mt-1 mono-stat text-3xl font-light">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
