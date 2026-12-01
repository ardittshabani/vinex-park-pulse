import { useEffect, useRef, useState } from "react";
import { useT } from "@/lib/i18n";

/**
 * An architectural section through Block 1, drawn in SVG.
 *
 * Shows only stated facts: nine residential floors, penthouses (with pools) on floor 10 of
 * Block 1, a waste lift on every floor, an individual heat pump per residence and the
 * underground parking level shared across the whole complex. No flat counts, layouts or dimensions: it is captioned as a diagram, not to scale.
 *
 * One orchestrated moment when it scrolls into view: the linework draws itself floor by floor,
 * a parcel drops down the waste-lift shaft lighting each floor's hatch, and the heat pumps light
 * up floor by floor. Then it is still. The toggles highlight one system and dim the rest.
 * Without JavaScript or with reduced motion, the finished drawing shows straight away.
 */

type Focus = "lift" | "heat" | "penthouse" | "parking";

const FLOORS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// Geometry (viewBox 0 0 600 640): ground line at y 560, ground floor 520–560, floors 36 high.
const X0 = 90;
const X1 = 470;
const GROUND = 560;
const FLOOR_H = 36;
const floorTop = (n: number) => 520 - FLOOR_H * n; // n = 1..9
const PENT_TOP = floorTop(9) - 40;
const SHAFT = { x: 420, w: 24 };

const CSS = `
.bs-svg { --ink: var(--espresso); --hot: var(--gold); --fill: var(--gold-soft); }
.bs-line { fill: none; stroke: var(--ink); stroke-width: 1.7; vector-effect: non-scaling-stroke; }
.bs-thin { stroke-width: 1; opacity: 0.7; }
.bs-fill { fill: var(--fill); opacity: 0.35; stroke: none; }
.bs-hatch { fill: var(--background); stroke: var(--ink); stroke-width: 1; }
.bs-pump { fill: var(--background); stroke: var(--ink); stroke-width: 1; }
.bs-parcel { fill: var(--hot); opacity: 0; }
.bs-cont { fill: none; stroke: var(--ink); stroke-width: 1.2; stroke-dasharray: 4 5; vector-effect: non-scaling-stroke; }
.bs-label { fill: currentColor; font-size: 13px; }
.bs-group { transition: opacity .35s ease; }
.bs-svg[data-focus] .bs-group { opacity: 0.18; }
.bs-svg[data-focus="lift"] .bs-lift,
.bs-svg[data-focus="heat"] .bs-heat,
.bs-svg[data-focus="penthouse"] .bs-pent,
.bs-svg[data-focus="parking"] .bs-park { opacity: 1; }
.bs-svg[data-focus="lift"] .bs-lift .bs-line,
.bs-svg[data-focus="penthouse"] .bs-pent .bs-line,
.bs-svg[data-focus="parking"] .bs-park .bs-line { stroke: var(--hot); stroke-width: 2; }
.bs-svg[data-focus="parking"] .bs-park .bs-cont { stroke: var(--hot); }
.bs-svg[data-focus="lift"] .bs-hatch,
.bs-svg[data-focus="heat"] .bs-pump { fill: var(--hot); stroke: var(--hot); }
@media (prefers-reduced-motion: no-preference) {
  .bs-armed .bs-line { stroke-dasharray: 1; stroke-dashoffset: 1; }
  .bs-armed .bs-fill, .bs-armed .bs-label, .bs-armed .bs-hatch, .bs-armed .bs-pump { opacity: 0; }
  .bs-run .bs-line { animation: bs-draw 0.9s cubic-bezier(.6,0,.3,1) var(--d, 0s) both; }
  .bs-run .bs-fill { animation: bs-fade 0.8s ease var(--d, 0s) both; }
  .bs-run .bs-label, .bs-run .bs-hatch, .bs-run .bs-pump { animation: bs-in 0.6s ease var(--d, 0s) both; }
  .bs-run .bs-parcel { animation: bs-drop 2.6s cubic-bezier(.45,0,.55,1) 2.3s both; }
  .bs-run .bs-hatch { animation: bs-in 0.6s ease var(--d, 0s) both, bs-flash 0.7s ease var(--h, 0s) backwards; }
  .bs-run .bs-pump { animation: bs-in 0.6s ease var(--d, 0s) both, bs-glow 0.9s ease var(--p, 0s) backwards; }
}
@keyframes bs-draw { to { stroke-dashoffset: 0; } }
@keyframes bs-fade { from { opacity: 0; } }
@keyframes bs-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes bs-drop {
  0% { opacity: 0; transform: translateY(0); }
  6% { opacity: 1; }
  94% { opacity: 1; }
  100% { opacity: 0; transform: translateY(${GROUND - floorTop(9) - 18}px); }
}
@keyframes bs-flash { 0% { fill: var(--background); } 35% { fill: var(--hot); } 100% { fill: var(--background); } }
@keyframes bs-glow { 0% { fill: var(--background); } 40% { fill: var(--hot); } 100% { fill: var(--background); } }
`;

export function BuildingSection() {
  const { t } = useT();
  const ref = useRef<SVGSVGElement>(null);
  const [focus, setFocus] = useState<Focus | null>(null);
  const [armed, setArmed] = useState(false);
  const [run, setRun] = useState(false);

  // Arm the drawing (hide it) only when JavaScript runs and motion is allowed, then draw it
  // once it is properly in view. Without JS the finished drawing is simply there.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.6) return; // already on screen: no replay
    setArmed(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const options: { id: Focus; label: string; text: string }[] = [
    {
      id: "lift",
      label: t("Waste lift on every floor"),
      text: t("A waste lift on every floor keeps waste out of the stairs and corridors."),
    },
    {
      id: "heat",
      label: t("Heat pump per residence"),
      text: t("Every residence has its own heat pump for efficient heating and cooling."),
    },
    {
      id: "penthouse",
      label: t("Penthouses on floor 10"),
      text: t("Floor 10 of Block 1 holds only penthouses, each with a pool."),
    },
    {
      id: "parking",
      label: t("Underground parking"),
      text: t("Underground parking for every resident and for visitors to the shopping centre."),
    },
  ];
  const active = options.find((o) => o.id === focus);

  // Timing (seconds): frame draws first, then floors bottom-up; the parcel passes floor 9 → 1;
  // heat pumps light floor 1 → 10.
  const floorDelay = (n: number) => 0.35 + n * 0.12;
  const hatchAt = (n: number) => 2.3 + ((9 - n) / 9) * 2.4 + 0.15;
  const pumpAt = (n: number) => 5.1 + (n - 1) * 0.11;

  return (
    <section className="container-luxe section-y">
      <style>{CSS}</style>
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <h2 className="text-4xl md:text-5xl text-balance">{t("Inside a Vinex Park block.")}</h2>
          <p className="mt-5 max-w-md text-foreground/70 leading-relaxed">
            {t(
              "A section through Block 1: nine residential floors, penthouses on floor 10 and parking underground.",
            )}
          </p>

          <div className="mt-8" role="group" aria-label={t("Show in the drawing")}>
            {options.map((o) => {
              const on = focus === o.id;
              return (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFocus(on ? null : o.id)}
                  className={`flex w-full items-center gap-4 border-t border-foreground/15 py-3.5 text-left text-[15px] transition-colors last:border-b ${
                    on ? "text-foreground" : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-px w-8 shrink-0 transition-all duration-300 ${on ? "bg-stone-warm h-0.5" : "bg-foreground/40"}`}
                  />
                  {o.label}
                </button>
              );
            })}
          </div>
          <p
            className="mt-5 min-h-[3rem] max-w-md text-sm leading-relaxed text-foreground/75"
            aria-live="polite"
          >
            {active?.text}
          </p>
        </div>

        <figure className="lg:col-span-7">
          {/* The SVG is the figure's direct child: a global rule styles figure > div as a photo card. */}
          <svg
            ref={ref}
            viewBox="0 0 600 640"
            className={`bs-svg w-full h-auto max-h-[78vh] text-foreground/75 ${armed ? "bs-armed" : ""} ${run ? "bs-run" : ""}`}
            data-focus={focus ?? undefined}
            role="img"
            aria-labelledby="bs-title"
          >
            <title id="bs-title">{t("Section through Block 1")}</title>

            {/* Frame: ground line, building outline, floor slabs, ground-floor columns */}
            <g className="bs-group bs-frame">
              <line
                className="bs-line bs-thin"
                pathLength={1}
                x1={20}
                y1={GROUND}
                x2={540}
                y2={GROUND}
                style={{ ["--d" as string]: "0s" }}
              />
              <rect
                className="bs-fill"
                x={X0}
                y={floorTop(9)}
                width={X1 - X0}
                height={520 - floorTop(9)}
                style={{ ["--d" as string]: "1.6s" }}
              />
              <rect
                className="bs-line"
                pathLength={1}
                x={X0}
                y={floorTop(9)}
                width={X1 - X0}
                height={GROUND - floorTop(9)}
                style={{ ["--d" as string]: "0.15s" }}
              />
              {FLOORS.map((n) => (
                <line
                  key={n}
                  className="bs-line bs-thin"
                  pathLength={1}
                  x1={X0}
                  y1={floorTop(n) + FLOOR_H}
                  x2={X1}
                  y2={floorTop(n) + FLOOR_H}
                  style={{ ["--d" as string]: `${floorDelay(n)}s` }}
                />
              ))}
              {[130, 210, 290, 370].map((x, i) => (
                <line
                  key={x}
                  className="bs-line bs-thin"
                  pathLength={1}
                  x1={x}
                  y1={526}
                  x2={x}
                  y2={GROUND}
                  style={{ ["--d" as string]: `${0.3 + i * 0.05}s` }}
                />
              ))}
              {FLOORS.map((n) => (
                <text
                  key={n}
                  className="bs-label"
                  x={X1 + 14}
                  y={floorTop(n) + 23}
                  style={{ ["--d" as string]: `${floorDelay(n) + 0.3}s` }}
                >
                  {n}
                </text>
              ))}
              <text className="bs-label" x={X1 + 14} y={545} style={{ ["--d" as string]: "0.6s" }}>
                {t("Ground floor")}
              </text>
            </g>

            {/* Floor 10: penthouses with pools on the terrace (Block 1) */}
            <g className="bs-group bs-pent">
              <rect
                className="bs-line"
                pathLength={1}
                x={150}
                y={PENT_TOP}
                width={260}
                height={40}
                style={{ ["--d" as string]: "1.5s" }}
              />
              <rect
                className="bs-line bs-thin"
                pathLength={1}
                x={X0 + 10}
                y={floorTop(9) - 8}
                width={44}
                height={8}
                style={{ ["--d" as string]: "1.8s" }}
              />
              <text
                className="bs-label"
                x={X1 + 14}
                y={PENT_TOP + 25}
                style={{ ["--d" as string]: "1.8s" }}
              >
                10
              </text>
            </g>

            {/* Waste lift: shaft through floors 1–9, a hatch on every floor, and the parcel */}
            <g className="bs-group bs-lift">
              <rect
                className="bs-line"
                pathLength={1}
                x={SHAFT.x}
                y={floorTop(9)}
                width={SHAFT.w}
                height={520 - floorTop(9)}
                style={{ ["--d" as string]: "1.2s" }}
              />
              {FLOORS.map((n) => (
                <rect
                  key={n}
                  className="bs-hatch"
                  x={SHAFT.x - 9}
                  y={floorTop(n) + 13}
                  width={9}
                  height={10}
                  style={{
                    ["--d" as string]: `${floorDelay(n) + 0.5}s`,
                    ["--h" as string]: `${hatchAt(n)}s`,
                  }}
                />
              ))}
              <rect
                className="bs-parcel"
                x={SHAFT.x + 7}
                y={floorTop(9) + 4}
                width={10}
                height={10}
              />
            </g>

            {/* Heat pumps: one marker per floor stands for "a heat pump in every residence" */}
            <g className="bs-group bs-heat">
              {[...FLOORS, 10].map((n) => {
                const cx = n === 10 ? 172 : X0 + 26;
                const cy = n === 10 ? PENT_TOP + 20 : floorTop(n) + 18;
                return (
                  <g key={n}>
                    <circle
                      className="bs-pump"
                      cx={cx}
                      cy={cy}
                      r={7}
                      style={{
                        ["--d" as string]: `${(n === 10 ? 1.7 : floorDelay(n)) + 0.6}s`,
                        ["--p" as string]: `${pumpAt(n)}s`,
                      }}
                    />
                    <path
                      className="bs-line bs-thin"
                      pathLength={1}
                      d={`M${cx - 4} ${cy}h8M${cx} ${cy - 4}v8`}
                      style={{ ["--d" as string]: `${(n === 10 ? 1.7 : floorDelay(n)) + 0.6}s` }}
                    />
                  </g>
                );
              })}
            </g>

            {/* Underground parking: one shared level under the whole complex, so it runs past
                both ends of the section and continues (dashed) beyond the drawing. */}
            <g className="bs-group bs-park">
              {[GROUND + 8, GROUND + 60].map((y) => (
                <line
                  key={y}
                  className="bs-line"
                  pathLength={1}
                  x1={60}
                  y1={y}
                  x2={540}
                  y2={y}
                  style={{ ["--d" as string]: "0.45s" }}
                />
              ))}
              {[GROUND + 8, GROUND + 60].flatMap((y) => [
                <line
                  key={`l${y}`}
                  className="bs-cont bs-label"
                  x1={14}
                  y1={y}
                  x2={60}
                  y2={y}
                  style={{ ["--d" as string]: "1s" }}
                />,
                <line
                  key={`r${y}`}
                  className="bs-cont bs-label"
                  x1={540}
                  y1={y}
                  x2={586}
                  y2={y}
                  style={{ ["--d" as string]: "1s" }}
                />,
              ])}
              <text
                className="bs-label"
                x={X0 + 16}
                y={GROUND + 39}
                style={{ ["--d" as string]: "0.9s" }}
              >
                {t("Underground parking, shared across the complex")}
              </text>
            </g>
          </svg>
          <figcaption className="mt-3 text-xs text-foreground/60">
            {t("Diagram, not to scale.")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
