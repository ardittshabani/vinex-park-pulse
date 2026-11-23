import { useEffect, useRef, type ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  stats,
  image,
  children,
  animated,
}: {
  animated?: boolean;
  eyebrow: string;
  title: string;
  subtitle?: string;
  stats?: { value: string; label: string }[];
  /** Optional full-bleed background photo */
  image?: string;
  children?: ReactNode;
}) {
  const imgRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!animated || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
            <img src={image} alt="" className={`absolute inset-0 size-full object-cover scale-105 ${animated ? "kenburns" : ""}`} loading="eager" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/55 to-espresso/5" />
        </>
      )}
      <div className={`relative container-luxe w-full ${image ? "pt-32 pb-12 md:pb-32" : "pt-32 pb-16 md:pt-44 md:pb-28"}`}>
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className={`eyebrow reveal ${image ? "!text-gold-soft [text-shadow:0_1px_10px_rgb(0_0_0/0.65)]" : ""}`}>{eyebrow}</div>
            <h1 className="mt-5 text-5xl md:text-7xl xl:text-8xl text-balance reveal reveal-delay-1">{title}</h1>
            {subtitle && (
              <p className={`mt-6 max-w-2xl text-base md:text-lg reveal reveal-delay-2 ${image ? "text-cream/80" : "text-foreground/70"}`}>{subtitle}</p>
            )}
            {children}
          </div>
          {stats && stats.length > 0 && (
            <div className={`lg:col-span-4 reveal reveal-delay-3 ${image ? "hidden md:block" : ""}`}>
              <dl className={`grid grid-cols-2 gap-x-6 gap-y-5 p-6 rounded-md border ${image ? "border-cream/15 bg-cream/5 backdrop-blur-md" : "border-foreground/10 bg-card/60"}`}>
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col justify-between">
                    <dt className={`text-[10px] uppercase tracking-[0.22em] ${image ? "text-cream/60" : "text-foreground/55"}`}>{s.label}</dt>
                    <dd className="mt-1 mono-stat text-3xl font-light">{s.value}</dd>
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
