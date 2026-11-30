import { useEffect, useRef, useState, type ReactNode } from "react";
import { isPhoto, type Photo } from "@/lib/photo";

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Headline whose words rise out of a clipping mask, one after another. */
function RiseWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={`${w}-${i}`}>
          {i > 0 && " "}
          <span aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]">
            <span className="word-rise inline-block" style={{ animationDelay: `${0.2 + i * 0.09}s` }}>
              {w}
            </span>
          </span>
        </span>
      ))}
    </>
  );
}

/** Counts whole numbers up from zero once the hero is on screen. Other values pass through. */
function CountUp({ value, animate }: { value: string; animate: boolean }) {
  const target = /^\d+$/.test(value) ? Number(value) : null;
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    if (target === null || !animate) return;
    if (reduceMotion()) { setN(target); return; }
    setN(0);
    const start = performance.now();
    const duration = 1400;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, animate]);

  if (target === null || n === null) return <>{value}</>;
  return <>{n}</>;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  stats,
  image,
  imageSrcSet,
  mobileImage,
  children,
  animated,
}: {
  animated?: boolean;
  eyebrow: string;
  title: string;
  subtitle?: string;
  stats?: { value: string; label: string }[];
  /** Optional full-bleed background photo: a URL or a prepared photo (AVIF with WebP fallback). */
  image?: string | Photo;
  /** Optional responsive sources for `image`, e.g. "small.webp 960w, large.webp 1920w". */
  imageSrcSet?: string;
  /** Optional portrait srcset for phones held upright (art direction), so a wide photo is not cropped and enlarged. */
  mobileImage?: string;
  children?: ReactNode;
}) {
  const imgRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!animated || reduceMotion()) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (imgRef.current) imgRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.3}px, 0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [animated]);

  return (
    <section
      data-no-reveal
      className={`relative w-full overflow-hidden ${image ? "dark-band min-h-[92svh] flex items-end" : "border-b border-foreground/10"}`}
    >
      {image && (
        <>
          <div ref={imgRef} className="absolute inset-0 will-change-transform">
            <picture>
              {mobileImage && (
                <source media="(max-width: 767px) and (orientation: portrait)" srcSet={mobileImage} sizes="100vw" />
              )}
              {isPhoto(image) && <source type="image/avif" srcSet={image.avif} sizes="100vw" />}
              {isPhoto(image) && <source type="image/webp" srcSet={image.webp} sizes="100vw" />}
              <img
                src={isPhoto(image) ? image.src : image}
                srcSet={isPhoto(image) ? undefined : imageSrcSet}
                sizes="100vw"
                alt=""
                className={`absolute inset-0 size-full object-cover scale-105 ${animated ? "kenburns" : ""}`}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/55 to-espresso/5" />
          {/* The portrait phone image is a light facade, so cream text needs a darker base there. */}
          {mobileImage && <div className="absolute inset-0 bg-espresso/50 md:hidden" aria-hidden />}
        </>
      )}
      <div className={`relative container-luxe w-full ${image ? "pt-32 pb-12 md:pb-32" : "pt-32 pb-16 md:pt-44 md:pb-28"}`}>
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className={`eyebrow reveal ${image ? "!text-gold-soft [text-shadow:0_1px_10px_rgb(0_0_0/0.65)]" : ""}`}>{eyebrow}</div>
            <h1 className="mt-5 text-5xl md:text-7xl xl:text-8xl text-balance">
              {animated ? <RiseWords text={title} /> : <span className="inline-block reveal-rise reveal-delay-1">{title}</span>}
            </h1>
            {subtitle && (
              <p className={`mt-6 max-w-2xl text-base md:text-lg reveal-rise reveal-delay-2 ${image ? "text-cream/80" : "text-foreground/70"}`}>{subtitle}</p>
            )}
            {children}
          </div>
          {stats && stats.length > 0 && (
            <div className={`lg:col-span-4 reveal reveal-delay-3 ${image ? "hidden md:block" : ""}`}>
              <dl className={`grid grid-cols-2 gap-x-6 gap-y-5 p-6 rounded-md border ${image ? "border-cream/15 bg-cream/5 backdrop-blur-md" : "border-foreground/10 bg-card/60"}`}>
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col justify-between">
                    <dt className={`text-[10px] uppercase tracking-[0.22em] ${image ? "text-cream/60" : "text-foreground/75"}`}>{s.label}</dt>
                    <dd className="mt-1 mono-stat text-3xl font-light">
                      <CountUp value={s.value} animate={!!animated && mounted} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>
      {image && animated && (
        <div aria-hidden className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-cream/70 text-[10px] uppercase tracking-[0.3em]">
          Scroll
          <span className="scroll-cue block h-10 w-px bg-cream/60" />
        </div>
      )}
    </section>
  );
}
