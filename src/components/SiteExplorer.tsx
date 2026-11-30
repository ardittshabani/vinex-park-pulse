import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, X } from "lucide-react";
import { photos } from "@/lib/photos.gen";
import { useT } from "@/lib/i18n";

type Spot = {
  id: string;
  x: number; // % from left
  y: number; // % from top
  title: string;
  body: string;
  to: "/residences" | "/park" | "/infrastructure";
  cta: string;
};

// Positions measured on the catalog's top-down site render.
const SPOTS: Spot[] = [
  {
    id: "residences",
    x: 50,
    y: 12,
    title: "Residences",
    body: "Nine-floor blocks wrap the courtyard on both sides, so most homes look onto green space.",
    to: "/residences",
    cta: "View apartments",
  },
  {
    id: "rooftop",
    x: 27,
    y: 16,
    title: "Rooftop terrace",
    body: "Shared roof terraces with seating above the courtyard.",
    to: "/park",
    cta: "See the park",
  },
  {
    id: "court",
    x: 50,
    y: 50,
    title: "Basketball court",
    body: "A full court at the centre of the courtyard, framed by trees.",
    to: "/park",
    cta: "See the park",
  },
  {
    id: "playground",
    x: 27,
    y: 47,
    title: "Children's playground",
    body: "Play areas on both sides of the court, in sight of the homes around them.",
    to: "/park",
    cta: "See the park",
  },
  {
    id: "gardens",
    x: 72,
    y: 40,
    title: "Gardens",
    body: "Lawns, trees and paths that loop around the courtyard.",
    to: "/park",
    cta: "See the park",
  },
  {
    id: "parking",
    x: 96,
    y: 44,
    title: "Parking",
    body: "Car parking beside the blocks, with storage units and bicycle parking.",
    to: "/infrastructure",
    cta: "Infrastructure",
  },
];

export function SiteExplorer() {
  const { t } = useT();
  const [active, setActive] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const spot = SPOTS.find((s) => s.id === active) ?? null;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <div>
      <div className="relative">
        <div
          ref={ref}
          className="relative overflow-hidden border border-foreground/10 bg-secondary/40 aspect-[4/3] md:aspect-[990/746]"
        >
          {/* Picture zooms gently toward the chosen spot */}
          <picture>
            <source
              type="image/avif"
              srcSet={photos.courtyard.avif}
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
            <source
              type="image/webp"
              srcSet={photos.courtyard.webp}
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
            <img
              src={photos.courtyard.src}
              width={photos.courtyard.width}
              height={photos.courtyard.height}
              loading="lazy"
              decoding="async"
              alt={t(
                "Top-down render of Vinex Park: residential blocks around a courtyard with a basketball court, playgrounds and gardens",
              )}
              className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none"
              style={{
                transformOrigin: spot ? `${spot.x}% ${spot.y}%` : "50% 50%",
                transform: spot ? "scale(1.35)" : "scale(1)",
              }}
            />
          </picture>
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-0 bg-espresso/25 transition-opacity duration-500 ${spot ? "opacity-100" : "opacity-0"}`}
          />

          {SPOTS.map((s, i) => {
            const isActive = s.id === active;
            const dimmed = active && !isActive;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(isActive ? null : s.id)}
                aria-pressed={isActive}
                aria-label={t(s.title)}
                className={`group absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${dimmed ? "opacity-0 pointer-events-none" : "opacity-100"}`}
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
              >
                <span
                  className={`relative flex size-9 md:size-10 items-center justify-center transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
                  }`}
                  style={{ transitionDelay: inView ? `${150 + i * 110}ms` : "0ms" }}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-0 rounded-full bg-gold-soft/60 motion-safe:animate-ping ${isActive ? "hidden" : ""}`}
                    style={{ animationDuration: "2.4s", animationDelay: `${i * 0.35}s` }}
                  />
                  <span
                    className={`relative flex size-7 md:size-8 items-center justify-center rounded-full border-2 border-white text-[11px] font-semibold shadow-lg transition-colors ${
                      isActive
                        ? "bg-white text-espresso"
                        : "bg-espresso text-white group-hover:bg-stone-warm"
                    }`}
                  >
                    {i + 1}
                  </span>
                </span>
                <span className="pointer-events-none absolute left-1/2 top-full mt-1 hidden -translate-x-1/2 whitespace-nowrap bg-white/95 px-2 py-0.5 text-[11px] text-espresso shadow md:group-hover:block">
                  {t(s.title)}
                </span>
              </button>
            );
          })}
        </div>
        {/* Info card: slides in from the right on larger screens, from the bottom on phones */}
        <div
          role="region"
          aria-live="polite"
          aria-label={spot ? t(spot.title) : undefined}
          className={`z-20 bg-background/95 backdrop-blur border border-foreground/10 shadow-2xl transition-all duration-500 ease-out motion-reduce:transition-none
          md:absolute md:right-5 md:top-5 md:w-[340px] md:p-6
          ${
            spot
              ? "mt-3 p-5 opacity-100 translate-y-0 md:mt-0 md:translate-x-0"
              : "h-0 overflow-hidden border-0 p-0 opacity-0 -translate-y-2 md:h-auto md:border md:translate-y-0 md:translate-x-8 pointer-events-none"
          }`}
        >
          {spot && (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="eyebrow !mt-0">
                    {String(SPOTS.indexOf(spot) + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-2 font-display text-2xl">{t(spot.title)}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label={t("Close")}
                  className="-mr-1 -mt-1 p-1 text-foreground/60 hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-foreground/75">{t(spot.body)}</p>
              <Link
                to={spot.to}
                className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground hover:text-stone-warm"
              >
                {t(spot.cta)} <ArrowRight className="size-3.5" />
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Legend doubles as a list of the spots */}
      <ol className="mt-5 flex flex-wrap gap-2">
        {SPOTS.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => setActive(s.id === active ? null : s.id)}
              className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs transition-colors ${
                s.id === active
                  ? "border-foreground bg-foreground text-background"
                  : "border-foreground/20 hover:border-foreground"
              }`}
            >
              <span className="mono-stat">{i + 1}</span> {t(s.title)}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
