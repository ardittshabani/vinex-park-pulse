import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useT } from "@/lib/i18n";
import { units, type Unit } from "@/lib/units";
import {
  PLATE_BLOCK,
  PLATE_BLOCKS,
  PLATE_RING,
  PLATE_UNITS,
  PLATE_VIEWBOX,
  SITE_VIEWBOX,
} from "@/lib/block1-plate";
import {
  B2_BLOCK,
  B2_CORRIDOR,
  B2_CORRIDOR_LABEL,
  B2_STAIRS,
  B2_UNITS,
  B2_VIEWBOX,
} from "@/lib/block2-plate";
import { B3_BLOCK, B3_UNITS, B3_VIEWBOX } from "@/lib/block3-plate";
import { getPlan } from "@/lib/floorplans";
import { PlanStage } from "@/components/PlanStage";

/**
 * "Choose your apartment", one block per slide: swipe (or tap a tab, an arrow or the key plan)
 * to go from Block 1 to Block 2 and Block 3.
 *
 * - Block 1: the seven types on the floor plate, traced from the catalogue's position diagrams.
 * - Block 2: the catalogue has no position diagram, so its three types show as plan cards.
 * - Block 3: the seven types on the floor plate, traced from the architect's drawings.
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
  "Block 3": units.filter((u) => u.block === "Block 3"),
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
.core-label { fill: var(--espresso); fill-opacity: .75; letter-spacing: .08em; text-transform: uppercase; pointer-events: none; paint-order: stroke; stroke: var(--card); stroke-width: 6px; }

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


@media (prefers-reduced-motion: no-preference) {
  .bk-swap[data-on="false"] { transform: translateY(10px); }
  .key-halo { animation: key-halo 2.4s ease-out 3; transform-box: fill-box; transform-origin: center; }
  /* Content of the block just swiped to settles in. Only after the first change of block, so the
     section does not animate on page load. */
  .bk-slide[data-on="true"] .bk-pop { animation: bk-pop .55s cubic-bezier(.2,.7,.2,1) calc(var(--i, 0) * 55ms) both; transform-box: fill-box; transform-origin: center; }
  .bk-slide[data-on="true"] .bk-rise { animation: bk-rise .6s cubic-bezier(.2,.7,.2,1) calc(.1s + var(--i, 0) * 90ms) both; }
  .bk-hint-arrow { animation: bk-nudge 1.1s ease-in-out .6s 4; }
}
@keyframes bk-pop { from { opacity: 0; transform: scale(.86); } to { opacity: 1; transform: none; } }
@keyframes bk-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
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
    <section
      id="choose-apartment"
      className="container-luxe section-y scroll-mt-16"
      aria-roledescription="carousel"
    >
      <style>{CSS}</style>
      <div className="grid lg:grid-cols-12 gap-x-16 gap-y-8 items-start">
        <div className="lg:col-span-4 lg:col-start-1 lg:row-start-1">
          {/* All three versions share one grid cell, so the height never changes while swiping
              (which would push the slides down mid-swipe); the current one fades in. */}
          <div className="grid">
            {BLOCKS.map((b, i) => (
              <div
                key={b}
                className="bk-swap [grid-area:1/1]"
                data-on={i === active}
                aria-hidden={i !== active}
              >
                <h2 className="text-4xl md:text-5xl text-balance">
                  {t(`Choose your apartment in ${b}.`)}
                </h2>
                <p className="mt-5 max-w-sm text-foreground/70 leading-relaxed">
                  {b === "Block 1"
                    ? t("Tap a type on the floor plan. Each type repeats on floors 1 to 9.")
                    : t("Tap a type on the floor plan to see its size and plans.")}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Details of the chosen type: beside the slides on wide screens, below them on phones */}
        <div className="lg:col-span-4 lg:col-start-1 lg:row-start-2 order-3 lg:order-none">
          <div className="border-t border-foreground/15 pt-6 min-h-[13rem]" aria-live="polite">
            {unit ? (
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
                {/* The chosen type's plan rises onto its stage, as on the unit page. */}
                <div className="mt-5">
                  <PlanStage
                    key={unit.slug}
                    compact
                    rise
                    furnished={getPlan(unit.slug, "furnished")}
                    name={`${t(block)} · ${unit.name}`}
                  />
                </div>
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
                {block === "Block 3"
                  ? t("Choose a type on the plan to see its size.")
                  : t("Choose a type on the plan to see its size and floors.")}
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
              <path
                className="key-ring"
                fillRule="evenodd"
                d={PLATE_RING.map((r) => `M${r}Z`).join("")}
              />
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
                <text
                  key={i}
                  className="key-n"
                  x={x}
                  y={y + 18}
                  textAnchor="middle"
                  opacity={i === active ? 0 : 1}
                >
                  {i + 1}
                </text>
              ))}
              {/* A marker glides to the chosen block */}
              <g
                className="key-dot"
                style={{ transform: `translate(${kx}px, ${ky}px)` }}
                aria-hidden
              >
                <circle className="key-halo" r={40} />
                <circle className="key-pin" r={40} />
                <text className="key-pin-n" y={18} textAnchor="middle">
                  {active + 1}
                </text>
              </g>
            </svg>
            <div className="min-w-0 grid">
              {BLOCKS.map((b, i) => (
                <div
                  key={b}
                  className="bk-swap [grid-area:1/1] self-center"
                  data-on={i === active}
                  aria-hidden={i !== active}
                >
                  <div className="text-xs uppercase tracking-[0.18em] text-foreground/75">
                    {t(b)}
                  </div>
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
                  i === active ? "text-foreground" : "text-foreground/75 hover:text-foreground"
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
              <Plate
                block="Block 1"
                viewBox={PLATE_VIEWBOX}
                outline={PLATE_BLOCK}
                shapes={PLATE_UNITS}
                context={PLATE_RING}
                picked={picked["Block 1"]}
                onPick={(slug) => pick("Block 1", slug)}
                caption={t("Based on the catalogue's position diagrams. Diagram, not to scale.")}
              />
            </Slide>

            {/* Block 2: schematic floor plate derived from the developer's site plan */}
            <Slide i={1} active={active} moved={moved}>
              <Plate
                block="Block 2"
                viewBox={B2_VIEWBOX}
                outline={B2_BLOCK}
                shapes={B2_UNITS}
                corridor={B2_CORRIDOR}
                corridorLabel={B2_CORRIDOR_LABEL}
                stairs={B2_STAIRS}
                upright
                picked={picked["Block 2"]}
                onPick={(slug) => pick("Block 2", slug)}
                caption={t("Assembled from the plans of the three types. Diagram, not to scale.")}
              />
            </Slide>

            {/* Block 3: the floor plate */}
            <Slide i={2} active={active} moved={moved}>
              <Plate
                block="Block 3"
                viewBox={B3_VIEWBOX}
                outline={B3_BLOCK}
                shapes={B3_UNITS}
                picked={picked["Block 3"]}
                onPick={(slug) => pick("Block 3", slug)}
                caption={t("Based on the architect's drawings for Block 3. Diagram, not to scale.")}
              />
            </Slide>
          </div>

          {/* Arrows and a swipe hint */}
          <div className="mt-5 flex items-center justify-between gap-4">
            <p
              className={`text-xs text-foreground/75 transition-opacity ${moved ? "opacity-0" : ""}`}
              aria-hidden
            >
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

/** A block's floor plate: one button per apartment type, plus a row of type buttons for phones. */
function Plate({
  block,
  viewBox,
  outline,
  shapes,
  context = [],
  corridor,
  corridorLabel,
  stairs,
  upright = false,
  picked,
  onPick,
  caption,
}: {
  block: BlockName;
  viewBox: string;
  outline: string;
  shapes: Record<number, string>;
  context?: string[];
  corridor?: string;
  corridorLabel?: [number, number];
  stairs?: string;
  /** A tall plate: drawn as a narrow column, with the corridor and stair labels turned to run along it. */
  upright?: boolean;
  picked: string | null;
  onPick: (slug: string) => void;
  caption: string;
}) {
  const { t } = useT();
  const treads = `treads${useId().replace(/[^\w-]/g, "")}`;
  const list = BLOCK_UNITS[block];
  // Labels keep the same on-screen size whatever the drawing's units
  const labelSize = (Number(viewBox.split(" ")[2]) * 15) / (upright ? 150 : 362);
  const core = (points: string, label: string, fill: string, at = centroid(points)) => {
    const [cx, cy] = at;
    return (
      <g aria-hidden>
        <polygon
          points={points}
          fill={fill}
          stroke="var(--espresso)"
          strokeOpacity={0.55}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <text
          className="core-label"
          x={cx}
          y={cy + labelSize / 4}
          textAnchor="middle"
          transform={upright ? `rotate(-90 ${cx} ${cy})` : undefined}
          style={{ fontSize: labelSize * 0.62 }}
        >
          {label}
        </text>
      </g>
    );
  };
  return (
    <>
      <figure>
        <svg
          viewBox={viewBox}
          className={
            upright
              ? "mx-auto block h-auto w-full max-w-[8.5rem] sm:max-w-[9.5rem]"
              : "w-full h-auto"
          }
          role="group"
          aria-label={t(`${block} floor plan`)}
        >
          {/* Context: the building ring, as drawn in the catalogue */}
          {context.map((points, i) => (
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
            points={outline}
            fill="var(--secondary)"
            stroke="var(--espresso)"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
          {stairs && (
            <defs>
              <pattern
                id={treads}
                patternUnits="userSpaceOnUse"
                width={10}
                height={10}
                patternTransform={upright ? "rotate(90)" : undefined}
              >
                <rect width={10} height={10} fill="var(--card)" />
                <line
                  x1={0}
                  y1={0}
                  x2={0}
                  y2={10}
                  stroke="var(--espresso)"
                  strokeOpacity={0.35}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              </pattern>
            </defs>
          )}
          {corridor && core(corridor, t("Corridor"), "var(--card)", corridorLabel)}
          {stairs && core(stairs, t("Stairs"), `url(#${treads})`)}
          {list.map((u, k) => {
            const n = Number(u.name.replace(/\D/g, ""));
            const points = shapes[n];
            const [cx, cy] = centroid(points);
            const on = picked === u.slug;
            return (
              <g key={u.slug} className="bk-pop" style={{ "--i": k } as CSSProperties}>
                <polygon
                  className="sel-unit"
                  points={points}
                  role="button"
                  tabIndex={0}
                  aria-pressed={on}
                  aria-label={`${t(block)} · ${u.name}, ${u.area} m²`}
                  onClick={() => onPick(u.slug)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onPick(u.slug);
                    }
                  }}
                />
                <text
                  className="sel-label"
                  x={cx}
                  y={cy + labelSize / 3}
                  textAnchor="middle"
                  style={{ fontSize: labelSize }}
                >
                  {n}
                </text>
              </g>
            );
          })}
        </svg>
        <figcaption className="mt-4 text-xs text-foreground/75">{caption}</figcaption>
      </figure>

      {/* The same choice as a row of buttons, easier to hit on a phone. Outside the figure: a
          global rule styles figure > div as a photo card. */}
      <TypeButtons list={list} picked={picked} onPick={onPick} label={t("Apartment types")} />
    </>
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
