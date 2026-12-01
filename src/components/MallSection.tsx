import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useT } from "@/lib/i18n";
import { replayKeyframes, useDrawOnView } from "@/hooks/use-draw-on-view";

/**
 * A section through the complex for the Qendra Tregtare page, drawn in SVG.
 *
 * Shows only what the site states: the shopping centre shares one ground plane with the
 * residential blocks and the city park, retail is steps from the residences, one underground
 * parking level serves residents and shopping-centre visitors, and retail and commercial spaces
 * are for lease (tenant mix and dates still being finalised). No shop names, brands or unit
 * counts; captioned as a diagram, not to scale.
 *
 * One sequence when it scrolls into view: the linework draws itself, a resident walks from the
 * block to the shops, a visitor's car drives down into the shared parking, and the shop fronts
 * light up as spaces for lease. Each toggle highlights its part and replays it.
 */

type Focus = "walk" | "parking" | "lease" | "park";

// Geometry (viewBox 0 0 640 330)
const GROUND = 236;
const PARK_TOP = GROUND + 8;
const PARK_FLOOR = GROUND + 58;
const BLOCK = { x: 30, y: 52, w: 150 }; // residential block: 9 floors of 20
const FLOOR_H = 20;
const DOOR_X = BLOCK.x + BLOCK.w - 16;
const SHOPS = [
  { x: 226, w: 104 },
  { x: 346, w: 104 },
];
const SHOP_WALL = GROUND - 46;
const SHOP_PEAK = SHOP_WALL - 26;
const TREES = [492, 528, 566, 604];
const RAMP = { x1: 632, y1: GROUND, x2: 556, y2: PARK_FLOOR };
const RAMP_DEG = (Math.atan2(RAMP.y2 - RAMP.y1, RAMP.x1 - RAMP.x2) * 180) / Math.PI;
const PARKED_X = 380;
const WALK_TO = SHOPS[0].x + 18;

const CSS = `
.ms-svg { --ink: var(--espresso); --hot: var(--gold); --fill: var(--gold-soft); }
.ms-line { fill: none; stroke: var(--ink); stroke-width: 1.6; vector-effect: non-scaling-stroke; }
.ms-thin { stroke-width: 1; opacity: 0.7; }
.ms-roof { fill: color-mix(in oklab, var(--espresso) 18%, var(--background)); stroke: var(--ink); stroke-width: 1.4; vector-effect: non-scaling-stroke; }
.ms-glass { fill: var(--background); stroke: var(--ink); stroke-width: 1; vector-effect: non-scaling-stroke; }
.ms-tree { fill: var(--fill); stroke: var(--ink); stroke-width: 1; vector-effect: non-scaling-stroke; }
.ms-cont { fill: none; stroke: var(--ink); stroke-width: 1.2; stroke-dasharray: 4 5; vector-effect: non-scaling-stroke; }
.ms-label { fill: currentColor; font-size: 12px; }
.ms-steps { fill: none; stroke: var(--hot); stroke-width: 2; stroke-dasharray: 2 6; stroke-linecap: round; opacity: 0; }
.ms-person { transform-box: view-box; transform-origin: 0 0; transform: translate(${WALK_TO}px, ${GROUND}px); }
.ms-person * { fill: var(--background); stroke: var(--ink); stroke-width: 1.4; vector-effect: non-scaling-stroke; }
.ms-car { transform-box: view-box; transform-origin: 0 0; transform: translate(${PARKED_X}px, ${PARK_FLOOR}px); }
.ms-car-line { fill: var(--background); stroke: var(--ink); stroke-width: 1.3; vector-effect: non-scaling-stroke; }
.ms-wheel { transform-box: fill-box; transform-origin: center; }
.ms-beam { fill: var(--hot); opacity: 0; }
.ms-leg { transform-box: fill-box; transform-origin: 50% 0%; }
.ms-leg-a { transform: rotate(16deg); }
.ms-leg-b { transform: rotate(-16deg); }
.ms-sway { transform-box: fill-box; transform-origin: 50% 100%; }
.ms-tag { fill: var(--espresso); font-size: 10px; font-weight: 500; opacity: 0; transition: opacity .3s ease; pointer-events: none; }
.ms-svg[data-focus="lease"] .ms-tag { opacity: 1; }
.ms-group { transition: opacity .35s ease; }
.ms-svg[data-focus] .ms-group { opacity: 0.2; }
.ms-svg[data-focus="walk"] .ms-walk,
.ms-svg[data-focus="parking"] .ms-park,
.ms-svg[data-focus="lease"] .ms-shops,
.ms-svg[data-focus="park"] .ms-trees { opacity: 1; }
.ms-svg[data-focus="walk"] .ms-shops,
.ms-svg[data-focus="walk"] .ms-block,
.ms-svg[data-focus="park"] .ms-shops { opacity: 0.6; }
.ms-svg[data-focus="walk"] .ms-steps { opacity: 1; }
.ms-svg[data-focus="walk"] .ms-person *, .ms-svg[data-focus="parking"] .ms-car-line,
.ms-svg[data-focus="parking"] .ms-park .ms-line, .ms-svg[data-focus="parking"] .ms-park .ms-cont { stroke: var(--hot); }
.ms-svg[data-focus="lease"] .ms-glass { fill: var(--hot); }
.ms-svg[data-focus="park"] .ms-tree { fill: var(--hot); }
@media (prefers-reduced-motion: no-preference) {
  .ms-armed .ms-line { stroke-dasharray: 1; stroke-dashoffset: 1; }
  .ms-armed .ms-roof, .ms-armed .ms-glass, .ms-armed .ms-tree, .ms-armed .ms-label, .ms-armed .ms-cont, .ms-armed .ms-person, .ms-armed .ms-car { opacity: 0; }
  .ms-run .ms-line { animation: ms-draw 0.9s cubic-bezier(.6,0,.3,1) var(--d, 0s) both; }
  .ms-run .ms-roof, .ms-run .ms-tree, .ms-run .ms-label, .ms-run .ms-cont { animation: ms-in 0.6s ease var(--d, 0s) both; }
  .ms-run .ms-glass { animation: ms-in 0.6s ease var(--d, 0s) both, ms-lit 1.4s ease calc(7.4s + var(--i, 0) * .35s) backwards; }
  .ms-run .ms-person { animation: ms-walk 2.2s linear 2.1s both; }
  .ms-run .ms-leg-a { animation: ms-stride .275s ease-in-out 2.1s 8 alternate; }
  .ms-run .ms-leg-b { animation: ms-stride-b .275s ease-in-out 2.1s 8 alternate; }
  .ms-run .ms-steps { animation: ms-steps 2.2s linear 2.1s both; }
  .ms-run .ms-car { animation: ms-drive 3s linear 4.4s both; }
  .ms-run .ms-wheel { animation: ms-roll .45s linear 4.4s 6.67; }
  .ms-run .ms-beam { animation: ms-beam 3s linear 4.4s both; }
  .ms-svg[data-play="walk"] .ms-person { animation: ms-walk-r 2.2s linear .15s both; }
  .ms-svg[data-play="walk"] .ms-steps { animation: ms-steps-r 2.2s linear .15s both; }
  .ms-svg[data-play="walk"] .ms-leg-a { animation: ms-stride-r .275s ease-in-out .15s 8 alternate; }
  .ms-svg[data-play="walk"] .ms-leg-b { animation: ms-stride-b-r .275s ease-in-out .15s 8 alternate; }
  .ms-svg[data-play="parking"] .ms-car { animation: ms-drive-r 3s linear .15s both; }
  .ms-svg[data-play="parking"] .ms-wheel { animation: ms-roll-r .45s linear .15s 6.67; }
  .ms-svg[data-play="parking"] .ms-beam { animation: ms-beam-r 3s linear .15s both; }
  .ms-svg[data-play="park"] .ms-sway { animation: ms-sway-r 1.8s ease-in-out calc(var(--i, 0) * .12s) both; }
  .ms-svg[data-play="lease"] .ms-glass { animation: ms-in .01s both, ms-lit-r 1.4s ease calc(.15s + var(--i, 0) * .35s) backwards; }
}
@keyframes ms-draw { 99% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 0; stroke-dasharray: none; } }
@keyframes ms-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes ms-lit { 0% { fill: var(--background); } 40% { fill: var(--hot); } 100% { fill: var(--background); } }
@keyframes ms-steps { 0% { opacity: 0; } 15% { opacity: 1; } 100% { opacity: 1; } }
@keyframes ms-stride { from { transform: rotate(22deg); } to { transform: rotate(-22deg); } }
@keyframes ms-stride-b { from { transform: rotate(-22deg); } to { transform: rotate(22deg); } }
@keyframes ms-roll { to { transform: rotate(360deg); } }
@keyframes ms-beam { 0%, 26% { opacity: 0; } 34%, 84% { opacity: .3; } 100% { opacity: 0; } }
@keyframes ms-sway { 0% { transform: rotate(0deg); } 25% { transform: rotate(3deg); } 55% { transform: rotate(-2deg); } 80% { transform: rotate(1deg); } 100% { transform: rotate(0deg); } }
@keyframes ms-walk {
  0% { opacity: 0; transform: translate(${DOOR_X}px, ${GROUND}px); }
  10% { opacity: 1; }
  25% { transform: translate(${DOOR_X + (WALK_TO - DOOR_X) * 0.25}px, ${GROUND - 1.5}px); }
  50% { transform: translate(${DOOR_X + (WALK_TO - DOOR_X) * 0.5}px, ${GROUND}px); }
  75% { transform: translate(${DOOR_X + (WALK_TO - DOOR_X) * 0.75}px, ${GROUND - 1.5}px); }
  100% { opacity: 1; transform: translate(${WALK_TO}px, ${GROUND}px); }
}
/* From the street on the right, down the ramp (nose down, facing left), along the floor, parked. */
@keyframes ms-drive {
  0% { opacity: 0; transform: translate(680px, ${GROUND}px) scale(-1, 1) rotate(0deg); }
  8% { opacity: 1; }
  22% { transform: translate(${RAMP.x1 + 4}px, ${GROUND}px) scale(-1, 1) rotate(0deg); }
  27% { transform: translate(${RAMP.x1 - 8}px, ${GROUND + 5}px) scale(-1, 1) rotate(${RAMP_DEG}deg); }
  48% { transform: translate(${RAMP.x2 + 10}px, ${PARK_FLOOR - 6}px) scale(-1, 1) rotate(${RAMP_DEG}deg); }
  54% { transform: translate(${RAMP.x2 - 8}px, ${PARK_FLOOR}px) scale(-1, 1) rotate(0deg); animation-timing-function: cubic-bezier(.2,.6,.3,1); }
  100% { opacity: 1; transform: translate(${PARKED_X}px, ${PARK_FLOOR}px) scale(-1, 1) rotate(0deg); }
}
`;
const REPLAY_CSS = replayKeyframes(CSS, [
  "ms-walk",
  "ms-steps",
  "ms-drive",
  "ms-lit",
  "ms-stride",
  "ms-stride-b",
  "ms-roll",
  "ms-beam",
  "ms-sway",
]);

export function MallSection() {
  const { t } = useT();
  const { ref, armed, run, play, replay } = useDrawOnView<SVGSVGElement, Focus>();
  const [focus, setFocus] = useState<Focus | null>(null);

  const options: { id: Focus; label: string; text: string }[] = [
    {
      id: "walk",
      label: t("Steps from the residences"),
      text: t(
        "Qendra Tregtare sits within the complex, putting everyday retail steps from the residences.",
      ),
    },
    {
      id: "parking",
      label: t("Parking for visitors"),
      text: t("Underground parking for every resident and for visitors to the shopping centre."),
    },
    {
      id: "lease",
      label: t("Spaces for lease"),
      text: t(
        "Retail and commercial spaces are available for lease. Tenant mix and opening dates are being finalised.",
      ),
    },
    {
      id: "park",
      label: t("Next to the city park"),
      text: t("Retail laid out next to the residential blocks and city park."),
    },
  ];
  const active = options.find((o) => o.id === focus);

  const choose = (id: Focus, on: boolean) => {
    const next = on ? null : id;
    setFocus(next);
    replay(next);
  };

  const floorDelay = (n: number) => 0.3 + n * 0.08;

  return (
    <section className="container-luxe section-y">
      <style>{CSS + REPLAY_CSS}</style>
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <h2 className="text-4xl md:text-5xl text-balance">
            {t("Shops, homes and park on one ground.")}
          </h2>
          <p className="mt-5 max-w-md text-foreground/70 leading-relaxed">
            {t(
              "Qendra Tregtare shares one ground plane with the residential blocks and the city park, with shared parking underground.",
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
          <div
            className="mt-5 min-h-[3rem] max-w-md text-sm leading-relaxed text-foreground/75"
            aria-live="polite"
          >
            {active?.text}
            {focus === "lease" && (
              <Link
                to="/contact"
                search={{ tab: "leasing" }}
                className="mt-3 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-foreground hover:text-stone-warm"
              >
                {t("Ask about leasing")} <ArrowRight className="size-3" />
              </Link>
            )}
          </div>
        </div>

        <figure className="lg:col-span-7">
          {/* The SVG is the figure's direct child: a global rule styles figure > div as a photo card. */}
          <svg
            ref={ref}
            viewBox="0 0 640 330"
            className={`ms-svg w-full h-auto text-foreground/75 ${armed ? "ms-armed" : ""} ${run ? "ms-run" : ""}`}
            data-focus={focus ?? undefined}
            data-play={play ?? undefined}
            role="img"
            aria-labelledby="ms-title"
          >
            <title id="ms-title">
              {t("Section through the complex: residences, Qendra Tregtare and the city park")}
            </title>

            {/* Ground line */}
            <line
              className="ms-line ms-thin"
              pathLength={1}
              x1={0}
              y1={GROUND}
              x2={640}
              y2={GROUND}
              style={{ ["--d" as string]: "0s" }}
            />

            {/* Residential block: nine floors */}
            <g className="ms-group ms-block">
              <rect
                className="ms-line"
                pathLength={1}
                x={BLOCK.x}
                y={BLOCK.y}
                width={BLOCK.w}
                height={GROUND - BLOCK.y}
                style={{ ["--d" as string]: "0.1s" }}
              />
              {Array.from({ length: 8 }, (_, i) => (
                <line
                  key={i}
                  className="ms-line ms-thin"
                  pathLength={1}
                  x1={BLOCK.x}
                  y1={BLOCK.y + FLOOR_H * (i + 1)}
                  x2={BLOCK.x + BLOCK.w}
                  y2={BLOCK.y + FLOOR_H * (i + 1)}
                  style={{ ["--d" as string]: `${floorDelay(i)}s` }}
                />
              ))}
              <rect
                className="ms-line ms-thin"
                pathLength={1}
                x={DOOR_X - 6}
                y={GROUND - 16}
                width={12}
                height={16}
                style={{ ["--d" as string]: "1s" }}
              />
              <text
                className="ms-label"
                x={BLOCK.x}
                y={BLOCK.y - 10}
                style={{ ["--d" as string]: "1s" }}
              >
                {t("Residences")}
              </text>
            </g>

            {/* Qendra Tregtare: low buildings with pitched roofs and shop fronts */}
            <g className="ms-group ms-shops">
              {SHOPS.map((s, i) => (
                <g key={s.x}>
                  <polygon
                    className="ms-roof"
                    points={`${s.x - 6},${SHOP_WALL} ${s.x + s.w / 2},${SHOP_PEAK} ${s.x + s.w + 6},${SHOP_WALL}`}
                    style={{ ["--d" as string]: `${1.1 + i * 0.15}s` }}
                  />
                  <rect
                    className="ms-line"
                    pathLength={1}
                    x={s.x}
                    y={SHOP_WALL}
                    width={s.w}
                    height={GROUND - SHOP_WALL}
                    style={{ ["--d" as string]: `${0.9 + i * 0.15}s` }}
                  />
                  <rect
                    className="ms-glass"
                    x={s.x + 10}
                    y={SHOP_WALL + 12}
                    width={s.w - 20}
                    height={GROUND - SHOP_WALL - 12}
                    style={{ ["--d" as string]: `${1.3 + i * 0.15}s`, ["--i" as string]: i }}
                  />
                  <text
                    className="ms-tag"
                    x={s.x + s.w / 2}
                    y={SHOP_WALL + 12 + (GROUND - SHOP_WALL - 12) / 2 + 4}
                    textAnchor="middle"
                  >
                    {t("For lease")}
                  </text>
                </g>
              ))}
              <text
                className="ms-label"
                x={(SHOPS[0].x + SHOPS[1].x + SHOPS[1].w) / 2}
                y={SHOP_PEAK - 12}
                textAnchor="middle"
                style={{ ["--d" as string]: "1.5s" }}
              >
                {t("Qendra Tregtare")}
              </text>
            </g>

            {/* City park */}
            <g className="ms-group ms-trees">
              {TREES.map((x, i) => (
                <g key={x} className="ms-sway" style={{ ["--i" as string]: i }}>
                  <line
                    className="ms-line ms-thin"
                    pathLength={1}
                    x1={x}
                    y1={GROUND}
                    x2={x}
                    y2={GROUND - 22}
                    style={{ ["--d" as string]: `${1.2 + i * 0.08}s` }}
                  />
                  <circle
                    className="ms-tree"
                    cx={x}
                    cy={GROUND - 32 - (i % 2) * 6}
                    r={14 + (i % 2) * 3}
                    style={{ ["--d" as string]: `${1.4 + i * 0.08}s` }}
                  />
                </g>
              ))}
              <text
                className="ms-label"
                x={TREES[0] - 12}
                y={GROUND - 72}
                style={{ ["--d" as string]: "1.7s" }}
              >
                {t("City park")}
              </text>
            </g>

            {/* Walk from the residences to the shops */}
            <g className="ms-group ms-walk">
              <line
                className="ms-steps"
                x1={DOOR_X + 4}
                y1={GROUND - 3}
                x2={WALK_TO - 4}
                y2={GROUND - 3}
              />
              <g className="ms-person" aria-hidden="true">
                <circle cx={0} cy={-17} r={3.2} />
                <path d="M0 -13.5V-5M-3.5 -10h7" />
                <line className="ms-leg ms-leg-a" x1={0} y1={-5} x2={0} y2={0} />
                <line className="ms-leg ms-leg-b" x1={0} y1={-5} x2={0} y2={0} />
              </g>
            </g>

            {/* Shared underground parking, entered by a ramp from the street */}
            <g className="ms-group ms-park">
              <line
                className="ms-line"
                pathLength={1}
                x1={20}
                y1={PARK_TOP}
                x2={RAMP.x1 - 52}
                y2={PARK_TOP}
                style={{ ["--d" as string]: "0.4s" }}
              />
              <line
                className="ms-line"
                pathLength={1}
                x1={20}
                y1={PARK_FLOOR}
                x2={RAMP.x2}
                y2={PARK_FLOOR}
                style={{ ["--d" as string]: "0.4s" }}
              />
              <line
                className="ms-line"
                pathLength={1}
                x1={RAMP.x1}
                y1={RAMP.y1}
                x2={RAMP.x2}
                y2={RAMP.y2}
                style={{ ["--d" as string]: "0.6s" }}
              />
              {[PARK_TOP, PARK_FLOOR].map((y) => (
                <line
                  key={y}
                  className="ms-cont"
                  x1={0}
                  y1={y}
                  x2={20}
                  y2={y}
                  style={{ ["--d" as string]: "1s" }}
                />
              ))}
              <text
                className="ms-label"
                x={36}
                y={PARK_TOP + 30}
                style={{ ["--d" as string]: "0.9s" }}
              >
                {t("Underground parking, shared across the complex")}
              </text>
              <g className="ms-car" aria-hidden="true">
                <polygon className="ms-beam" points="17,-8 48,-14 48,-1" />
                <path
                  className="ms-car-line"
                  d="M-17 -4 L-17 -9 L-9 -10 L-5 -15 L7 -15 L11 -10 L17 -9 L17 -4 Z"
                />
                {[-9, 9].map((x) => (
                  <g key={x} className="ms-wheel">
                    <circle className="ms-car-line" cx={x} cy={-3} r={3} />
                    <path className="ms-car-line" d={`M${x - 2.4} -3h4.8M${x} -5.4v4.8`} />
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
