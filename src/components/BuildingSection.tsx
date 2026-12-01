import { useState } from "react";
import { replayKeyframes, useDrawOnView } from "@/hooks/use-draw-on-view";
import { useT } from "@/lib/i18n";

/**
 * An architectural section through Block 1, drawn in SVG.
 *
 * Shows only stated facts: nine residential floors, penthouses (with pools) on floor 10 of
 * Block 1, a waste lift on every floor, an individual heat pump per residence installed on the
 * roof of the block, and the underground parking level shared across the whole complex. No flat
 * or unit counts, layouts or dimensions: it is captioned as a diagram, not to scale.
 *
 * One orchestrated moment when it scrolls into view: the linework draws itself floor by floor,
 * a parcel drops down the waste-lift shaft lighting each floor's hatch, then the heat pumps on the
 * roof start and a warm pulse runs down the riser, lighting each floor from 10 down to 1. Then it
 * is still, apart from a car that drives down the ramp and parks underground. The toggles
 * highlight one system and dim the rest; the waste-lift, heat-pump and parking toggles also
 * replay their sequence.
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
// Heat pumps on the roof: a row of units on the penthouse roof, a riser down the left side.
const UNITS = [170, 208, 246, 284, 322, 360]; // a repeating pattern, not a unit count
const UNIT = { y: PENT_TOP - 22, w: 32, h: 20 };
const RISER = { x: 140, top: PENT_TOP + 4, bottom: floorTop(1) + 18 };
const FLOW_MS = 2.2; // seconds for the warm pulse to run from the roof to floor 1
const heatMarker = (n: number) =>
  n === 10 ? { cx: 172, cy: PENT_TOP + 20 } : { cx: X0 + 26, cy: floorTop(n) + 18 };
// Parking: a ramp from street level beside the block down to the shared parking floor, and bays.
const PARK_TOP = GROUND + 8;
const PARK_FLOOR = GROUND + 60;
const RAMP = { x1: 10, y1: GROUND, x2: 100, y2: PARK_FLOOR };
const RAMP_DEG = (Math.atan2(RAMP.y2 - RAMP.y1, RAMP.x2 - RAMP.x1) * 180) / Math.PI;
const BAYS = [120, 160, 200, 240, 280, 320, 360, 400, 440, 480, 520];
const PARKED_X = 300; // the car stops between the bays at 280 and 320
const DRIVE_S = 3.4;
/** Seconds after the pulse leaves the roof until it reaches floor n's branch. */
const pulseAt = (n: number) =>
  ((heatMarker(n).cy - RISER.top) / (RISER.bottom - RISER.top)) * FLOW_MS;

const CSS = `
.bs-svg { --ink: var(--espresso); --hot: var(--gold); --fill: var(--gold-soft); }
.bs-line { fill: none; stroke: var(--ink); stroke-width: 1.7; vector-effect: non-scaling-stroke; }
.bs-thin { stroke-width: 1; opacity: 0.7; }
.bs-fill { fill: var(--fill); opacity: 0.35; stroke: none; }
.bs-hatch { fill: var(--background); stroke: var(--ink); stroke-width: 1; }
.bs-pump { fill: var(--background); stroke: var(--ink); stroke-width: 1; }
.bs-parcel, .bs-flow { fill: var(--hot); opacity: 0; }
.bs-fan { transform-box: fill-box; transform-origin: center; }
.bs-car { transform-box: view-box; transform-origin: 0 0; transform: translate(${PARKED_X}px, ${PARK_FLOOR}px); }
.bs-car-line { fill: var(--background); stroke: var(--ink); stroke-width: 1.3; vector-effect: non-scaling-stroke; }
.bs-svg[data-focus="parking"] .bs-car-line { stroke: var(--hot); }
.bs-wheel { transform-box: fill-box; transform-origin: center; }
.bs-beam { fill: var(--hot); opacity: 0; }
.bs-warm { fill: none; stroke: var(--hot); stroke-width: 2.6; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; }
.bs-cont { fill: none; stroke: var(--ink); stroke-width: 1.2; stroke-dasharray: 4 5; vector-effect: non-scaling-stroke; }
.bs-label { fill: currentColor; font-size: 13px; }
.bs-group { transition: opacity .35s ease; }
.bs-svg[data-focus] .bs-group { opacity: 0.18; }
.bs-svg[data-focus="lift"] .bs-lift,
.bs-svg[data-focus="heat"] .bs-heat,
.bs-svg[data-focus="penthouse"] .bs-pent,
.bs-svg[data-focus="parking"] .bs-park { opacity: 1; }
.bs-svg[data-focus="lift"] .bs-lift .bs-line,
.bs-svg[data-focus="heat"] .bs-heat .bs-line,
.bs-svg[data-focus="penthouse"] .bs-pent .bs-line,
.bs-svg[data-focus="parking"] .bs-park .bs-line { stroke: var(--hot); stroke-width: 2; }
.bs-svg[data-focus="parking"] .bs-park .bs-cont { stroke: var(--hot); }
.bs-svg[data-focus="lift"] .bs-hatch,
.bs-svg[data-focus="heat"] .bs-pump { fill: var(--hot); stroke: var(--hot); }
@media (prefers-reduced-motion: no-preference) {
  .bs-armed .bs-line { stroke-dasharray: 1; stroke-dashoffset: 1; }
  .bs-armed .bs-fill, .bs-armed .bs-label, .bs-armed .bs-hatch, .bs-armed .bs-pump, .bs-armed .bs-car { opacity: 0; }
  .bs-run .bs-line { animation: bs-draw 0.9s cubic-bezier(.6,0,.3,1) var(--d, 0s) both; }
  .bs-run .bs-fill { animation: bs-fade 0.8s ease var(--d, 0s) both; }
  .bs-run .bs-label, .bs-run .bs-hatch, .bs-run .bs-pump { animation: bs-in 0.6s ease var(--d, 0s) both; }
  .bs-run .bs-parcel { animation: bs-drop 2.6s cubic-bezier(.45,0,.55,1) 2.3s both; }
  .bs-run .bs-hatch { animation: bs-in 0.6s ease var(--d, 0s) both, bs-flash 0.7s ease var(--h, 0s) backwards; }
  .bs-run .bs-pump { animation: bs-in 0.6s ease var(--d, 0s) both, bs-glow 0.9s ease var(--p, 0s) backwards; }
  .bs-run .bs-fan { animation: bs-spin 0.55s linear 5s 5; }
  .bs-run .bs-flow { animation: bs-flow ${FLOW_MS}s cubic-bezier(.4,0,.6,1) 5.3s both; }
  .bs-run .bs-car { animation: bs-drive ${DRIVE_S}s linear 7.8s both; }
  .bs-run .bs-wheel { animation: bs-roll .45s linear 7.8s ${(DRIVE_S / 0.45).toFixed(2)}; }
  .bs-run .bs-beam { animation: bs-beam ${DRIVE_S}s linear 7.8s both; }
  .bs-run .bs-warm { animation: bs-warm ${FLOW_MS}s cubic-bezier(.4,0,.6,1) 5.3s both; }
  /* Replays when a toggle is chosen (restarted by re-setting data-play). */
  .bs-svg[data-play="lift"] .bs-parcel { animation: bs-drop-r 2.6s cubic-bezier(.45,0,.55,1) .2s both; }
  .bs-svg[data-play="lift"] .bs-hatch { animation: bs-in .01s both, bs-flash-r 0.7s ease calc(var(--hr, 0s) + .2s) backwards; }
  .bs-svg[data-play="heat"] .bs-fan { animation: bs-spin-r 0.55s linear 0s 5; }
  .bs-svg[data-play="heat"] .bs-flow { animation: bs-flow-r ${FLOW_MS}s cubic-bezier(.4,0,.6,1) .3s both; }
  .bs-svg[data-play="heat"] .bs-pump { animation: bs-in .01s both, bs-glow-r 0.9s ease calc(var(--pr, 0s) + .3s) backwards; }
  .bs-svg[data-play="parking"] .bs-car { animation: bs-drive-r ${DRIVE_S}s linear .2s both; }
  .bs-svg[data-play="parking"] .bs-wheel { animation: bs-roll-r .45s linear .2s ${(DRIVE_S / 0.45).toFixed(2)}; }
  .bs-svg[data-play="parking"] .bs-beam { animation: bs-beam-r ${DRIVE_S}s linear .2s both; }
  .bs-svg[data-play="heat"] .bs-warm { animation: bs-warm-r ${FLOW_MS}s cubic-bezier(.4,0,.6,1) .3s both; }
}
/* Along the street, tilt onto the ramp, down to the parking floor, level out, roll to a stop. */
@keyframes bs-drive {
  0% { opacity: 0; transform: translate(-30px, ${GROUND}px) rotate(0deg); }
  8% { opacity: 1; }
  20% { transform: translate(${RAMP.x1 - 4}px, ${GROUND}px) rotate(0deg); }
  25% { transform: translate(${RAMP.x1 + 8}px, ${GROUND + 5}px) rotate(${RAMP_DEG}deg); }
  47% { transform: translate(${RAMP.x2 - 10}px, ${PARK_FLOOR - 6}px) rotate(${RAMP_DEG}deg); }
  53% { transform: translate(${RAMP.x2 + 8}px, ${PARK_FLOOR}px) rotate(0deg); animation-timing-function: cubic-bezier(.2,.6,.3,1); }
  100% { opacity: 1; transform: translate(${PARKED_X}px, ${PARK_FLOOR}px) rotate(0deg); }
}
@keyframes bs-spin { to { transform: rotate(360deg); } }
@keyframes bs-flow {
  0% { opacity: 0; transform: translateY(0); }
  8% { opacity: 1; }
  92% { opacity: 1; }
  100% { opacity: 0; transform: translateY(${RISER.bottom - RISER.top}px); }
}
/* The dash is measured with pathLength, which non-scaling strokes skew slightly: switch to a solid
   stroke at the very end so every line finishes complete. */
@keyframes bs-draw { 99% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 0; stroke-dasharray: none; } }
@keyframes bs-fade { from { opacity: 0; } }
@keyframes bs-in { from { opacity: 0; } to { opacity: 1; } }
/* Falls, lands with a small bounce, settles and fades. */
@keyframes bs-drop {
  0% { opacity: 0; transform: translateY(0); animation-timing-function: cubic-bezier(.5,0,.9,.6); }
  6% { opacity: 1; }
  82% { transform: translateY(${GROUND - floorTop(9) - 18}px); animation-timing-function: cubic-bezier(.2,.7,.4,1); }
  89% { transform: translateY(${GROUND - floorTop(9) - 24}px); animation-timing-function: cubic-bezier(.6,0,.8,.4); }
  94% { opacity: 1; transform: translateY(${GROUND - floorTop(9) - 18}px); }
  100% { opacity: 0; transform: translateY(${GROUND - floorTop(9) - 18}px); }
}
@keyframes bs-roll { to { transform: rotate(360deg); } }
@keyframes bs-beam { 0%, 24% { opacity: 0; } 32%, 84% { opacity: .3; } 100% { opacity: 0; } }
@keyframes bs-warm {
  0% { opacity: 1; stroke-dashoffset: 1; }
  80% { opacity: 1; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dashoffset: 0; }
}
@keyframes bs-flash { 0% { fill: var(--background); } 35% { fill: var(--hot); } 100% { fill: var(--background); } }
@keyframes bs-glow { 0% { fill: var(--background); } 40% { fill: var(--hot); } 100% { fill: var(--background); } }
`;

/** Copies of the sequence keyframes under new names, used by the toggle replays. */
const REPLAY_CSS = replayKeyframes(CSS, [
  "bs-drop",
  "bs-flash",
  "bs-spin",
  "bs-flow",
  "bs-glow",
  "bs-drive",
  "bs-roll",
  "bs-beam",
  "bs-warm",
]);

export function BuildingSection() {
  const { t } = useT();
  const { ref, armed, run, play, replay } = useDrawOnView<SVGSVGElement, Focus>();
  const [focus, setFocus] = useState<Focus | null>(null);

  const options: { id: Focus; label: string; text: string }[] = [
    {
      id: "lift",
      label: t("Waste lift on every floor"),
      text: t("A waste lift on every floor keeps waste out of the stairs and corridors."),
    },
    {
      id: "heat",
      label: t("Heat pump per residence"),
      text: t("Every residence has its own heat pump, installed on the roof of the block."),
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
  // then the roof units start and the warm pulse lights floor 10 → 1 on its way down.
  const floorDelay = (n: number) => 0.35 + n * 0.12;
  const hatchIn = (n: number) => ((9 - n) / 9) * 2.0 + 0.15; // after the parcel starts
  const hatchAt = (n: number) => 2.3 + hatchIn(n);
  const pumpAt = (n: number) => 5.3 + pulseAt(n);

  // Choosing the waste-lift or heat-pump toggle replays that system's sequence.
  const choose = (id: Focus, on: boolean) => {
    const next = on ? null : id;
    setFocus(next);
    replay(next === "lift" || next === "heat" || next === "parking" ? next : null);
  };

  return (
    <section className="container-luxe section-y">
      <style>{CSS + REPLAY_CSS}</style>
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <h2 className="text-4xl md:text-5xl text-balance">{t("Inside a Vinex Park block.")}</h2>
          <p className="mt-5 max-w-md text-foreground/70 leading-relaxed">
            {t(
              "A section through Block 1: nine residential floors, penthouses on floor 10, heat pumps on the roof and parking underground.",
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
                  onClick={() => choose(o.id, on)}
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
            data-play={play ?? undefined}
            role="img"
            aria-labelledby="bs-title"
          >
            <title id="bs-title">{t("Section through Block 1")}</title>

            {/* Frame: ground line, building outline, floor slabs, ground-floor columns */}
            <g className="bs-group bs-frame">
              <line
                className="bs-line bs-thin"
                pathLength={1}
                x1={0}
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
                    ["--hr" as string]: `${hatchIn(n)}s`,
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

            {/* Heat pumps: units on the roof, a riser down the block and a branch to every floor.
                One marker per floor stands for "a heat pump in every residence". */}
            <g className="bs-group bs-heat">
              <text
                className="bs-label"
                x={(UNITS[0] + UNITS[UNITS.length - 1] + UNIT.w) / 2}
                y={UNIT.y - 10}
                textAnchor="middle"
                style={{ ["--d" as string]: "2.1s" }}
              >
                {t("Heat pumps on the roof")}
              </text>
              {UNITS.map((x, i) => (
                <g key={x}>
                  <rect
                    className="bs-line bs-thin"
                    pathLength={1}
                    x={x}
                    y={UNIT.y}
                    width={UNIT.w}
                    height={UNIT.h}
                    style={{ ["--d" as string]: `${1.85 + i * 0.05}s` }}
                  />
                  <g className="bs-fan">
                    <circle
                      className="bs-line bs-thin"
                      pathLength={1}
                      cx={x + UNIT.w / 2}
                      cy={UNIT.y + UNIT.h / 2}
                      r={6}
                      style={{ ["--d" as string]: `${1.95 + i * 0.05}s` }}
                    />
                    <path
                      className="bs-line bs-thin"
                      pathLength={1}
                      d={`M${x + UNIT.w / 2 - 5} ${UNIT.y + UNIT.h / 2}h10M${x + UNIT.w / 2} ${UNIT.y + UNIT.h / 2 - 5}v10`}
                      style={{ ["--d" as string]: `${1.95 + i * 0.05}s` }}
                    />
                  </g>
                </g>
              ))}
              {/* Riser: from the first unit, over the parapet and down the block */}
              <path
                className="bs-line bs-thin"
                pathLength={1}
                d={`M${UNITS[0] + UNIT.w / 2} ${UNIT.y + UNIT.h}V${RISER.top}H${RISER.x}V${RISER.bottom}`}
                style={{ ["--d" as string]: "2s" }}
              />
              {[...FLOORS, 10].map((n) => {
                const { cx, cy } = heatMarker(n);
                const fromRight = cx > RISER.x;
                return (
                  <g key={n}>
                    <line
                      className="bs-line bs-thin"
                      pathLength={1}
                      x1={RISER.x}
                      y1={cy}
                      x2={fromRight ? cx - 7 : cx + 7}
                      y2={cy}
                      style={{ ["--d" as string]: `${2.1 + (10 - n) * 0.03}s` }}
                    />
                    <circle
                      className="bs-pump"
                      cx={cx}
                      cy={cy}
                      r={7}
                      style={{
                        ["--d" as string]: `${(n === 10 ? 1.7 : floorDelay(n)) + 0.6}s`,
                        ["--p" as string]: `${pumpAt(n)}s`,
                        ["--pr" as string]: `${pulseAt(n)}s`,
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
              {/* Warm line that fills the riser behind the pulse */}
              <path
                className="bs-warm"
                pathLength={1}
                d={`M${RISER.x} ${RISER.top}V${RISER.bottom}`}
              />
              <circle className="bs-flow" cx={RISER.x} cy={RISER.top} r={4.5} />
            </g>

            {/* Underground parking: one shared level under the whole complex, so it runs past
                both ends of the section and continues (dashed) beyond the drawing. */}
            <g className="bs-group bs-park">
              {/* Slab over the parking (stops where the ramp comes in) and the parking floor */}
              <line
                className="bs-line"
                pathLength={1}
                x1={RAMP.x1 + 50}
                y1={PARK_TOP}
                x2={540}
                y2={PARK_TOP}
                style={{ ["--d" as string]: "0.45s" }}
              />
              <line
                className="bs-line"
                pathLength={1}
                x1={RAMP.x2}
                y1={PARK_FLOOR}
                x2={540}
                y2={PARK_FLOOR}
                style={{ ["--d" as string]: "0.45s" }}
              />
              {/* Ramp from the street down to the parking floor */}
              <line
                className="bs-line"
                pathLength={1}
                x1={RAMP.x1}
                y1={RAMP.y1}
                x2={RAMP.x2}
                y2={RAMP.y2}
                style={{ ["--d" as string]: "0.6s" }}
              />
              {BAYS.map((x, i) => (
                <line
                  key={x}
                  className="bs-line bs-thin"
                  pathLength={1}
                  x1={x}
                  y1={PARK_FLOOR}
                  x2={x}
                  y2={PARK_FLOOR - 9}
                  style={{ ["--d" as string]: `${0.7 + i * 0.04}s` }}
                />
              ))}
              {/* The level continues beyond the drawing on the right; the ramp closes it on the left. */}
              {[PARK_TOP, PARK_FLOOR].map((y) => (
                <line
                  key={`r${y}`}
                  className="bs-cont bs-label"
                  x1={540}
                  y1={y}
                  x2={586}
                  y2={y}
                  style={{ ["--d" as string]: "1s" }}
                />
              ))}
              <text
                className="bs-label"
                x={X1 - 6}
                y={GROUND + 30}
                textAnchor="end"
                style={{ ["--d" as string]: "0.9s" }}
              >
                {t("Underground parking, shared across the complex")}
              </text>
              {/* A car: side view, origin at the middle of its wheels' contact line */}
              <g className="bs-car" aria-hidden="true">
                <polygon className="bs-beam" points="17,-8 48,-14 48,-1" />
                <path
                  className="bs-car-line"
                  d="M-17 -4 L-17 -9 L-9 -10 L-5 -15 L7 -15 L11 -10 L17 -9 L17 -4 Z"
                />
                {[-9, 9].map((x) => (
                  <g key={x} className="bs-wheel">
                    <circle className="bs-car-line" cx={x} cy={-3} r={3} />
                    <path className="bs-car-line" d={`M${x - 2.4} -3h4.8M${x} -5.4v4.8`} />
                  </g>
                ))}
              </g>
            </g>
          </svg>
          <figcaption className="mt-3 text-xs text-foreground/75">
            {t("Diagram, not to scale.")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
