import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useT } from "@/lib/i18n";
import { units, type Unit } from "@/lib/units";
import { getPlan } from "@/lib/floorplans";
import {
  PLATE_BLOCK,
  PLATE_BLOCKS,
  PLATE_RING,
  PLATE_UNITS,
  PLATE_VIEWBOX,
  SITE_VIEWBOX,
} from "@/lib/block1-plate";

/**
 * "Choose your apartment", one block per slide: swipe (or tap a tab, an arrow or the key plan)
 * to go from Block 1 to Block 2 and Block 3.
 *
 * - Block 1: the seven types on the floor plate, traced from the catalogue's position diagrams.
 * - Block 2: the catalogue has no position diagram, so its three types show as plan cards.
 * - Block 3: at foundation stage; its types are not published yet.
 *
 * The key plan above the slides shows where each block sits on the site (positions given by the
 * developer) and follows the swipe. The track is a native scroll-snap row, so swiping is the
 * browser's own; the tab indicator follows the scroll position without re-rendering.
 */

const BLOCKS = ["Block 1", "Block 2", "Block 3"] as const;
type BlockName = (typeof BLOCKS)[number];

const STATUS: Record<BlockName, string> = {
  "Block 1": "Structure complete; finishing works inside and outside under way",
  "Block 2": "Under construction",
  "Block 3": "Foundation stage",
};

const BLOCK_UNITS: Record<BlockName, Unit[]> = {
  "Block 1": units.filter((u) => u.block === "Block 1"),
  "Block 2": units.filter((u) => u.block === "Block 2"),
  "Block 3": [],
};

const SITE_BLOCKS = [PLATE_BLOCK, PLATE_BLOCKS[2], PLATE_BLOCKS[3]];

const centroid = (points: string) => {
  const p = points.split(" ").map((xy) => xy.split(",").map(Number));
  return [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
};
const SITE_CENTRES = SITE_BLOCKS.map(centroid);

const CSS = `
.sel-unit { fill: var(--gold-soft); stroke: var(--espresso); stroke-width: 1.2; vector-effect: non-scaling-stroke; cursor: pointer; transition: fill .25s ease; }
.sel-unit:hover { fill: color-mix(in oklab, var(--gold) 45%, var(--gold-soft)); }
.sel-unit[aria-pressed="true"] { fill: var(--gold); }
.sel-unit:focus { outline: none; }
.sel-unit:focus-visible { stroke: var(--espresso); stroke-width: 3; }
.sel-label { fill: var(--espresso); font-size: 15px; font-weight: 500; pointer-events: none; }

.bk-track { scrollbar-width: none; overscroll-behavior-x: contain; }
.bk-track::-webkit-scrollbar { display: none; }
.bk-ind { transform: translateX(calc(var(--p, 0) * 100%)); }
.bk-swap { transition: opacity .45s ease, transform .45s cubic-bezier(.2,.7,.2,1), visibility 0s .45s; }
.bk-swap[data-on="false"] { opacity: 0; visibility: hidden; }
.bk-swap[data-on="true"] { transition-delay: .08s, .08s, 0s; }

.key-ring { fill: var(--secondary); stroke: currentColor; stroke-opacity: .25; stroke-width: 1; vector-effect: non-scaling-stroke; }
.key-b { fill: color-mix(in oklab, var(--gold-soft) 70%, var(--secondary)); stroke: var(--espresso); stroke-opacity: .5; stroke-width: 1; vector-effect: non-scaling-stroke; cursor: pointer; transition: fill .5s ease, stroke-opacity .5s ease; }
.key-b[data-on="true"] { fill: var(--gold); stroke-opacity: 1; }
.key-b:focus { outline: none; }
.key-b:focus-visible { stroke-width: 3; stroke-opacity: 1; }
.key-n { fill: var(--espresso); font-size: 54px; font-weight: 500; pointer-events: none; }
.key-pin-n { fill: var(--background); font-size: 50px; font-weight: 500; }
.key-dot { transition: transform .7s cubic-bezier(.65,0,.35,1); }
.key-pin { fill: var(--espresso); }
.key-halo { fill: none; stroke: var(--espresso); stroke-width: 2; vector-effect: non-scaling-stroke; opacity: 0; }

.b3-ground { stroke: var(--espresso); stroke-width: 1.4; vector-effect: non-scaling-stroke; }
.b3-slab { fill: var(--espresso); opacity: .85; }
.b3-ghost { fill: none; stroke: var(--espresso); stroke-opacity: .45; stroke-width: 1.2; stroke-dasharray: 5 5; vector-effect: non-scaling-stroke; }
.b3-crane { fill: none; stroke: var(--espresso); stroke-width: 1.4; vector-effect: non-scaling-stroke; stroke-linecap: round; }
.b3-tag { fill: var(--gold); }
.b3-tag-t { fill: var(--espresso); font-size: 13px; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; }

@media (prefers-reduced-motion: no-preference) {
  .bk-swap[data-on="false"] { transform: translateY(10px); }
  .key-halo { animation: key-halo 2.4s ease-out infinite; transform-box: fill-box; transform-origin: center; }
  /* Content of the block just swiped to settles in. Only after the first change of block, so the
     section does not animate on page load. */
  .bk-slide[data-on="true"] .bk-pop { animation: bk-pop .55s cubic-bezier(.2,.7,.2,1) calc(var(--i, 0) * 55ms) both; transform-box: fill-box; transform-origin: center; }
  .bk-slide[data-on="true"] .bk-rise { animation: bk-rise .6s cubic-bezier(.2,.7,.2,1) calc(.1s + var(--i, 0) * 90ms) both; }
  .bk-slide[data-on="true"] .b3-slab { animation: b3-pour .9s cubic-bezier(.3,.7,.3,1) .15s both; transform-box: fill-box; transform-origin: 50% 0%; }
  .bk-slide[data-on="true"] .b3-ghost { animation: b3-ghost 1.1s ease .8s both, b3-march 1.2s linear .8s 3; }
  .bk-slide[data-on="true"] .b3-crane { animation: b3-draw 1s cubic-bezier(.4,0,.2,1) .3s both; stroke-dasharray: 1; }
  .bk-slide[data-on="true"] .b3-hook { animation: b3-swing 1.6s ease-in-out 1.2s 2 alternate both; transform-box: view-box; transform-origin: 318px 46px; }
  .bk-slide[data-on="true"] .b3-badge { animation: bk-rise .5s cubic-bezier(.2,.7,.2,1) 1.4s both; }
  .bk-hint-arrow { animation: bk-nudge 1.1s ease-in-out .6s 4; }
}
@keyframes bk-pop { from { opacity: 0; transform: scale(.86); } to { opacity: 1; transform: none; } }
@keyframes bk-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes b3-pour { from { transform: scaleY(0); } to { transform: none; } }
@keyframes b3-ghost { from { opacity: 0; } to { opacity: 1; } }
@keyframes b3-march { to { stroke-dashoffset: -20; } }
@keyframes b3-draw { from { stroke-dashoffset: 1; } 99% { stroke-dashoffset: 0; } to { stroke-dasharray: none; } }
@keyframes b3-swing { from { transform: rotate(-4deg); } to { transform: rotate(4deg); } }
@keyframes bk-nudge { 0%, 100% { transform: none; } 50% { transform: translateX(6px); } }
@keyframes key-halo { from { opacity: .7; transform: scale(.4); } to { opacity: 0; transform: scale(2.2); } }
`;

export function BlockSelector() {
  const { t } = useT();
  const track = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  /** Block chosen with a tab, arrow or the key plan, until the track gets there. */
  const target = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [moved, setMoved] = useState(false);
  const [picked, setPicked] = useState<Record<BlockName, string | null>>({
    "Block 1": null,
    "Block 2": null,
    "Block 3": null,
  });

  const block = BLOCKS[active];
  const unit = BLOCK_UNITS[block].find((u) => u.slug === picked[block]);
  const pick = (b: BlockName, slug: string) =>
    setPicked((p) => ({ ...p, [b]: p[b] === slug ? null : slug }));

  // Follow the swipe: the tab indicator moves with the scroll; the active block changes at the
  // half-way point.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    let idle = 0;
    // If a swipe is ever left part-way (a resize from the phone's toolbar or a rotation can stop
    // it), line the track up with the nearest block once scrolling has stopped.
    const settle = () => {
      clearTimeout(idle);
      idle = window.setTimeout(() => {
        const w = el.clientWidth;
        const dest = (target.current ?? Math.round(el.scrollLeft / w)) * w;
        if (Math.abs(el.scrollLeft - dest) > 1) el.scrollTo({ left: dest, behavior: "smooth" });
        else target.current = null;
      }, 200);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const p = el.scrollLeft / Math.max(1, el.clientWidth);
        tabs.current?.style.setProperty("--p", p.toFixed(3));
        const i = Math.min(BLOCKS.length - 1, Math.max(0, Math.round(p)));
        setActive((prev) => {
          if (prev !== i) setMoved(true);
          return i;
        });
      });
      settle();
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    const byHand = () => (target.current = null); // a swipe overrides a chosen block
    el.addEventListener("pointerdown", byHand, { passive: true });
    el.addEventListener("wheel", byHand, { passive: true });
    const ro = new ResizeObserver(settle);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerdown", byHand);
      el.removeEventListener("wheel", byHand);
      cancelAnimationFrame(frame);
      clearTimeout(idle);
      ro.disconnect();
    };
  }, []);

  const go = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    i = Math.min(BLOCKS.length - 1, Math.max(0, i));
    target.current = i;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  }, []);

  const [kx, ky] = SITE_CENTRES[active];

  return (
    <section className="container-luxe section-y" aria-roledescription="carousel">
      <style>{CSS}</style>
      <div className="grid lg:grid-cols-12 gap-x-16 gap-y-8 items-start">
        <div className="lg:col-span-4 lg:col-start-1 lg:row-start-1">
          {/* All three versions share one grid cell, so the height never changes while swiping
              (which would push the slides down mid-swipe); the current one fades in. */}
          <div className="grid">
            {BLOCKS.map((b, i) => (
              <div key={b} className="bk-swap [grid-area:1/1]" data-on={i === active} aria-hidden={i !== active}>
                <h2 className="text-4xl md:text-5xl text-balance">
                  {b === "Block 3"
                    ? t("Block 3 apartment types are coming soon.")
                    : t(`Choose your apartment in ${b}.`)}
                </h2>
                <p className="mt-5 max-w-sm text-foreground/70 leading-relaxed">
                  {b === "Block 1"
                    ? t("Tap a type on the floor plan. Each type repeats on floors 1 to 9.")
                    : b === "Block 2"
                      ? t("Tap a type to see its plan. Each type repeats on floors 1 to 9.")
                      : t("Block 3 is at foundation stage. Its apartment types will be shown here once they are ready.")}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Details of the chosen type: beside the slides on wide screens, below them on phones */}
        <div className="lg:col-span-4 lg:col-start-1 lg:row-start-2 order-3 lg:order-none">
          <div className="border-t border-foreground/15 pt-6 min-h-[13rem]" aria-live="polite">
            {block === "Block 3" ? (
              <>
                <div className="text-sm text-foreground/75">{t("Block 3")}</div>
                <div className="mt-1 font-display text-3xl">{t("Coming soon")}</div>
                <div className="mt-6">
                  <Link to="/contact" className="btn-solid sm:w-auto">
                    {t("Ask about Block 3")} <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </>
            ) : unit ? (
              <>
                <div className="text-sm text-foreground/75">{t(block)}</div>
                <div className="mt-1 font-display text-3xl">{unit.name}</div>
                <dl className="mt-5 grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <dt className="text-foreground/75">{t("Rooms")}</dt>
                    <dd className="mt-1">{t(`${unit.bedrooms}-bedroom`)}</dd>
                  </div>
                  <div>
                    <dt className="text-foreground/75">{t("Area")}</dt>
                    <dd className="mt-1 mono-stat">{unit.area} m²</dd>
                  </div>
                  {unit.floors && (
                    <div>
                      <dt className="text-foreground/75">{t("Floors")}</dt>
                      <dd className="mt-1 mono-stat">{unit.floors}</dd>
                    </div>
                  )}
                </dl>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/residences/$slug"
                    params={{ slug: unit.slug }}
                    className="btn-ghost sm:w-auto"
                  >
                    {t("View details")}
                  </Link>
                  <Link to="/contact" search={{ unit: unit.slug }} className="btn-solid sm:w-auto">
                    {t("Request price")} <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </>
            ) : (
              <p className="text-foreground/70">
                {block === "Block 1"
                  ? t("Choose a type on the plan to see its size and floors.")
                  : t("Choose a type to see its size and floors.")}
              </p>
            )}
          </div>
        </div>

        <div className="lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:row-span-2 order-2 lg:order-none min-w-0">
          {/* Where the block sits on the site, and how far along it is */}
          <div className="flex items-center gap-5">
            <svg
              viewBox={SITE_VIEWBOX}
              className="w-40 sm:w-48 shrink-0 h-auto"
              role="group"
              aria-label={t("Site plan")}
            >
              <path className="key-ring" fillRule="evenodd" d={PLATE_RING.map((r) => `M${r}Z`).join("")} />
              {SITE_BLOCKS.map((points, i) => (
                <polygon
                  key={i}
                  className="key-b"
                  points={points}
                  data-on={i === active}
                  role="button"
                  tabIndex={-1}
                  aria-label={t(BLOCKS[i])}
                  onClick={() => go(i)}
                />
              ))}
              {SITE_CENTRES.map(([x, y], i) => (
                <text key={i} className="key-n" x={x} y={y + 18} textAnchor="middle" opacity={i === active ? 0 : 1}>
                  {i + 1}
                </text>
              ))}
              {/* A marker glides to the chosen block */}
              <g className="key-dot" style={{ transform: `translate(${kx}px, ${ky}px)` }} aria-hidden>
                <circle className="key-halo" r={40} />
                <circle className="key-pin" r={40} />
                <text className="key-pin-n" y={18} textAnchor="middle">
                  {active + 1}
                </text>
              </g>
            </svg>
            <div className="min-w-0 grid">
              {BLOCKS.map((b, i) => (
                <div key={b} className="bk-swap [grid-area:1/1] self-center" data-on={i === active} aria-hidden={i !== active}>
                  <div className="text-xs uppercase tracking-[0.18em] text-foreground/75">{t(b)}</div>
                  <div className="mt-1 text-sm leading-snug text-foreground/85">{t(STATUS[b])}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Block tabs; the indicator follows the swipe */}
          <div
            ref={tabs}
            className="relative mt-6 grid grid-cols-3 border-b border-foreground/15"
            role="tablist"
            aria-label={t("Blocks")}
          >
            {BLOCKS.map((b, i) => (
              <button
                key={b}
                type="button"
                role="tab"
                id={`bk-tab-${i}`}
                aria-selected={i === active}
                aria-controls={`bk-slide-${i}`}
                onClick={() => go(i)}
                className={`min-h-11 text-sm transition-colors ${
                  i === active ? "text-foreground" : "text-foreground/60 hover:text-foreground"
                }`}
              >
                {t(b)}
              </button>
            ))}
            <span
              aria-hidden
              className="bk-ind absolute -bottom-px left-0 h-0.5 w-1/3 bg-foreground"
            />
          </div>

          <div
            ref={track}
            className="bk-track mt-6 flex overflow-x-auto snap-x snap-mandatory"
            tabIndex={-1}
          >
            {/* Block 1: the floor plate */}
            <Slide i={0} active={active} moved={moved}>
              <figure>
                <svg
                  viewBox={PLATE_VIEWBOX}
                  className="w-full h-auto"
                  role="group"
                  aria-label={t("Block 1 floor plan")}
                >
                  {PLATE_RING.map((points, i) => (
                    <polygon
                      key={i}
                      points={points}
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity={0.25}
                      strokeWidth={1}
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                  <polygon
                    points={PLATE_BLOCK}
                    fill="var(--secondary)"
                    stroke="var(--espresso)"
                    strokeWidth={1.5}
                    vectorEffect="non-scaling-stroke"
                  />
                  {BLOCK_UNITS["Block 1"].map((u, k) => {
                    const n = Number(u.name.replace(/\D/g, ""));
                    const points = PLATE_UNITS[n];
                    const [cx, cy] = centroid(points);
                    const on = picked["Block 1"] === u.slug;
                    return (
                      <g key={u.slug} className="bk-pop" style={{ "--i": k } as CSSProperties}>
                        <polygon
                          className="sel-unit"
                          points={points}
                          role="button"
                          tabIndex={0}
                          aria-pressed={on}
                          aria-label={`${t("Block 1")} · ${u.name}, ${u.area} m²`}
                          onClick={() => pick("Block 1", u.slug)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              pick("Block 1", u.slug);
                            }
                          }}
                        />
                        <text className="sel-label" x={cx} y={cy + 5} textAnchor="middle">
                          {n}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <figcaption className="mt-4 text-xs text-foreground/75">
                  {t("Based on the catalogue's position diagrams. Diagram, not to scale.")}
                </figcaption>
              </figure>

              {/* The same choice as a row of buttons, easier to hit on a phone. Outside the
                  figure: a global rule styles figure > div as a photo card. */}
              <TypeButtons
                list={BLOCK_UNITS["Block 1"]}
                picked={picked["Block 1"]}
                onPick={(s) => pick("Block 1", s)}
                label={t("Apartment types")}
              />
            </Slide>

            {/* Block 2: no position diagram in the catalogue, so the plans themselves */}
            <Slide i={1} active={active} moved={moved}>
              <div className="grid grid-cols-3 gap-3 sm:gap-4" role="group" aria-label={t("Block 2 apartment types")}>
                {BLOCK_UNITS["Block 2"].map((u, k) => {
                  const on = picked["Block 2"] === u.slug;
                  return (
                    <button
                      key={u.slug}
                      type="button"
                      aria-pressed={on}
                      onClick={() => pick("Block 2", u.slug)}
                      className={`bk-rise group text-left border p-2 sm:p-3 transition-colors ${
                        on ? "border-foreground bg-gold-soft/40" : "border-foreground/20 hover:border-foreground/50"
                      }`}
                      style={{ "--i": k } as CSSProperties}
                    >
                      {/* Fixed box: an image arriving mid-swipe must not change the height, or
                          scroll snapping pulls the track back */}
                      <div className="aspect-square bg-white p-1">
                        <img
                          src={getPlan(u.slug, "furnished")}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="size-full object-contain"
                        />
                      </div>
                      <div className="mt-2 sm:mt-3 flex flex-wrap items-baseline justify-between gap-x-2">
                        <span className="font-display text-lg sm:text-xl">{u.name}</span>
                        <span className="mono-stat text-xs sm:text-sm text-foreground/75">{u.area} m²</span>
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 text-xs text-foreground/75">{t("Floor plans from the catalogue.")}</p>
            </Slide>

            {/* Block 3: foundation stage */}
            <Slide i={2} active={active} moved={moved}>
              <figure>
                <svg viewBox="0 0 400 220" className="w-full h-auto" role="img" aria-label={t("Block 3 is at foundation stage.")}>
                  {/* the building to come, not drawn to any size */}
                  <rect className="b3-ghost" x={70} y={52} width={220} height={108} />
                  {/* crane */}
                  <path className="b3-crane" pathLength={1} d="M318 160V30M300 30H372M318 30L300 46M318 30l18 -14v14" />
                  <g className="b3-hook">
                    <path className="b3-crane" pathLength={1} d="M352 30V68m-5 0h10" />
                  </g>
                  <line className="b3-ground" x1={20} y1={160} x2={390} y2={160} />
                  {/* foundation, below ground */}
                  <rect className="b3-slab" x={62} y={160} width={236} height={22} />
                  <g className="b3-badge">
                    <rect className="b3-tag" x={115} y={92} width={130} height={30} rx={15} />
                    <text className="b3-tag-t" x={180} y={112} textAnchor="middle">
                      {t("Coming soon")}
                    </text>
                  </g>
                </svg>
                <figcaption className="mt-4 text-xs text-foreground/75">
                  {t("Diagram. Block 3 is at foundation stage.")}
                </figcaption>
              </figure>
            </Slide>
          </div>

          {/* Arrows and a swipe hint */}
          <div className="mt-5 flex items-center justify-between gap-4">
            <p className={`text-xs text-foreground/75 transition-opacity ${moved ? "opacity-0" : ""}`} aria-hidden>
              {t("Swipe to see Block 2 and Block 3")}{" "}
              <span className="bk-hint-arrow inline-block">→</span>
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(active - 1)}
                disabled={active === 0}
                aria-label={t("Previous block")}
                className="grid size-10 place-items-center border border-foreground/25 hover:border-foreground/60 disabled:opacity-30"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => go(active + 1)}
                disabled={active === BLOCKS.length - 1}
                aria-label={t("Next block")}
                className="grid size-10 place-items-center border border-foreground/25 hover:border-foreground/60 disabled:opacity-30"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Slide({
  i,
  active,
  moved,
  children,
}: {
  i: number;
  active: number;
  moved: boolean;
  children: ReactNode;
}) {
  return (
    <div
      id={`bk-slide-${i}`}
      role="tabpanel"
      aria-labelledby={`bk-tab-${i}`}
      className="bk-slide w-full shrink-0 snap-center snap-always"
      data-on={moved && i === active}
      inert={i !== active}
    >
      {children}
    </div>
  );
}

function TypeButtons({
  list,
  picked,
  onPick,
  label,
}: {
  list: Unit[];
  picked: string | null;
  onPick: (slug: string) => void;
  label: string;
}) {
  return (
    <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={label}>
      {list.map((u) => {
        const on = picked === u.slug;
        return (
          <button
            key={u.slug}
            type="button"
            aria-pressed={on}
            onClick={() => onPick(u.slug)}
            className={`min-h-10 px-3.5 text-sm border transition-colors ${
              on
                ? "bg-foreground text-background border-foreground"
                : "border-foreground/25 hover:border-foreground/60"
            }`}
          >
            {u.name}
          </button>
        );
      })}
    </div>
  );
}
